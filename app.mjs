import http from 'node:http';

const host = '127.0.0.1';
const port = Number(process.env.PORT || 4173);
const ollama = process.env.OLLAMA_URL || 'http://127.0.0.1:11434';
const page = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Yabah — Local AI</title><style>
:root{color-scheme:dark;font:16px system-ui,sans-serif;background:#10131a;color:#f4f5f7}*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px}.app{width:min(820px,100%);height:min(760px,90vh);display:flex;flex-direction:column;background:#191e28;border:1px solid #303746;border-radius:18px;overflow:hidden}.top{padding:18px 22px;border-bottom:1px solid #303746;display:flex;align-items:center;justify-content:space-between;gap:16px}.brand{font-size:20px;font-weight:700}.status{font-size:13px;color:#aab3c2}select,textarea,button{font:inherit;color:inherit;background:#222938;border:1px solid #394356;border-radius:10px;padding:10px}select{max-width:210px}.messages{flex:1;overflow:auto;padding:22px;display:flex;flex-direction:column;gap:14px}.bubble{white-space:pre-wrap;line-height:1.5;max-width:85%;padding:12px 15px;border-radius:14px}.user{align-self:flex-end;background:#365eaa}.assistant{align-self:flex-start;background:#252d3a}.empty{margin:auto;text-align:center;color:#aab3c2}.composer{display:flex;gap:10px;padding:16px;border-top:1px solid #303746}.composer textarea{flex:1;resize:none;min-height:48px;max-height:130px}.composer button{background:#4f7ee0;border:0;padding-inline:18px;cursor:pointer}.composer button:disabled{opacity:.55;cursor:wait}.hint{padding:0 18px 12px;color:#9ea8b7;font-size:12px}@media(max-width:560px){body{padding:0}.app{height:100vh;border-radius:0}.top{align-items:flex-start;flex-direction:column}.bubble{max-width:95%}}
</style></head><body><main class="app"><header class="top"><div><div class="brand">Yabah</div><div class="status" id="status">Checking local AI…</div></div><select id="models" aria-label="Choose a local model"></select></header><section class="messages" id="messages"><div class="empty" id="empty">Your private, local assistant.<br>Choose a model and say hello.</div></section><form class="composer" id="form"><textarea id="input" placeholder="Message Yabah…" aria-label="Message" required></textarea><button id="send">Send</button></form><div class="hint">Runs on this laptop with Ollama. A downloaded model is required for offline replies.</div></main><script>
const $=id=>document.getElementById(id), messages=$('messages'), history=[];let busy=false;
function bubble(role,text){$('empty')?.remove();const el=document.createElement('div');el.className='bubble '+role;el.textContent=text;messages.append(el);messages.scrollTop=messages.scrollHeight;return el}
async function refresh(){try{const r=await fetch('/api/models');if(!r.ok)throw Error();const data=await r.json();$('models').replaceChildren(...data.models.map(m=>{const o=document.createElement('option');o.value=m.name;o.textContent=m.name;return o}));$('status').textContent=data.models.length?'Local AI ready':'Ollama is running; download a model to chat';if(!data.models.length)$('models').add(new Option('No models installed',''));}catch{$('status').textContent='Ollama is not running';$('models').replaceChildren(new Option('Install and start Ollama',''));}}
$('form').addEventListener('submit',async e=>{e.preventDefault();const text=$('input').value.trim(),model=$('models').value;if(!text||!model||busy)return;busy=true;$('send').disabled=true;$('input').value='';history.push({role:'user',content:text});bubble('user',text);const pending=bubble('assistant','Thinking…');let answer='';try{const r=await fetch('/api/chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({model,messages:history})});if(!r.ok){const data=await r.json();throw Error(data.error||'The local model could not answer.')}if(!r.body)throw Error('Streaming is unavailable in this browser.');const reader=r.body.getReader(),decoder=new TextDecoder();let buffer='',finished=false,streamDone=false;while(!finished&&!streamDone){const part=await reader.read();finished=part.done;buffer+=decoder.decode(part.value||new Uint8Array(),{stream:!finished});let newline;while((newline=buffer.indexOf('\n'))>=0){const line=buffer.slice(0,newline).trim();buffer=buffer.slice(newline+1);if(!line)continue;const chunk=JSON.parse(line);if(chunk.error)throw Error(chunk.error);const piece=chunk.message?.content||'';if(piece){answer+=piece;pending.textContent=answer;messages.scrollTop=messages.scrollHeight;}if(chunk.done){streamDone=true;break;}}}if(buffer.trim()){const chunk=JSON.parse(buffer);if(chunk.error)throw Error(chunk.error);const piece=chunk.message?.content||'';if(piece){answer+=piece;pending.textContent=answer;}}if(!answer)throw Error('The model returned no answer.');history.push({role:'assistant',content:answer});}catch(err){if(history.at(-1)?.role==='user')history.pop();pending.textContent=(answer?answer+'\n\n':'')+'Could not finish the local reply. '+err.message;}finally{busy=false;$('send').disabled=false;$('input').focus();}});
$('input').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();$('form').requestSubmit();}});refresh();
</script></body></html>`;

const server = http.createServer(async (req, res) => {
  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); res.end(page); return;
  }
  if (req.method === 'GET' && req.url === '/api/models') {
    try { const upstream = await fetch(`${ollama}/api/tags`); const data = await upstream.json(); res.writeHead(upstream.status, { 'content-type': 'application/json' }); res.end(JSON.stringify(data)); }
    catch { res.writeHead(503, { 'content-type': 'application/json' }); res.end(JSON.stringify({ error: 'Ollama is not reachable', models: [] })); }
    return;
  }
  if (req.method === 'POST' && req.url === '/api/chat') {
    let body = ''; for await (const chunk of req) { body += chunk; if (body.length > 1_000_000) { res.writeHead(413); res.end(); return; } }
    try {
      const input = JSON.parse(body);
      if (typeof input.model !== 'string' || !Array.isArray(input.messages)) throw Error('Invalid chat request');
      const upstream = await fetch(`${ollama}/api/chat`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ model: input.model, messages: input.messages, stream: true, think: false }), signal: AbortSignal.timeout(120_000) });
      if (!upstream.ok) { const data = await upstream.json().catch(() => ({ error: 'The local model could not answer.' })); res.writeHead(upstream.status, { 'content-type': 'application/json' }); res.end(JSON.stringify(data)); return; }
      res.writeHead(200, { 'content-type': 'application/x-ndjson; charset=utf-8', 'cache-control': 'no-cache' });
      if (upstream.body) for await (const chunk of upstream.body) res.write(chunk);
      res.end();
    } catch (error) { if (!res.headersSent) { res.writeHead(502, { 'content-type': 'application/json' }); res.end(JSON.stringify({ error: error.message || 'Local AI request failed' })); } else res.end(); }
    return;
  }
  res.writeHead(404); res.end('Not found');
});
server.listen(port, host, () => console.log(`Yabah is running at http://${host}:${port}`));
