const url=process.env.SUPABASE_URL, key=process.env.SUPABASE_SECRET_KEY;
async function request(query,method='GET',body){if(!url||!key)throw Error('Supabase環境変数が未設定');const r=await fetch(url.replace(/\/$/,'')+'/rest/v1/wr_rooms'+query,{method,signal:AbortSignal.timeout(12000),headers:{apikey:key,'Content-Type':'application/json',Prefer:'return=representation'},body:body===undefined?undefined:JSON.stringify(body)});if(!r.ok){console.error('DB',r.status,await r.text());throw Error('データベース通信失敗 '+r.status)}return r.json()}
exports.get=async code=>{if(!/^[A-F0-9]{6}$/.test(code))return null;const a=await request('?code=eq.'+code);return a.length?{...a[0].payload,_version:a[0].version}:null};
exports.create=async r=>{await request('','POST',{code:r.code,payload:r,version:0})};
exports.update=async r=>{const {_version,...payload}=r;const a=await request('?code=eq.'+r.code+'&version=eq.'+_version,'PATCH',{payload,version:_version+1});if(!a.length)throw Error('同時操作が発生しました。再試行してね')};
