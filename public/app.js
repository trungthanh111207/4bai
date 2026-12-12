const $=id=>document.getElementById(id), main=document.querySelector('main')
const items=[
 ['clt','Giới hạn trung tâm','Định lý giới hạn trung tâm','Xem video và thay đổi cỡ mẫu để quan sát phân phối của trung bình mẫu.','#295cd2','#eaf1ff',clt],
 ['diem','Bảng điểm','Bảng điểm sinh viên','Lọc theo lớp, xem điểm tổng kết, tỷ lệ đạt và phân bố xếp loại.','#087d73','#e2f6f1',scores],
 ['du-doan','Dự đoán','Dự đoán điểm thi','Điều chỉnh bốn yếu tố học tập để thử mô hình hồi quy tuyến tính.','#7552bd','#f0ebff',predict],
 ['csv','Thống kê CSV','Thống kê dữ liệu CSV','Mở tệp CSV, chọn cột, tính thống kê mô tả và vẽ biểu đồ.','#ae5d16','#fff1de',csv]]
const seq=n=>Array.from({length:n},(_,i)=>i)
const fmt=(v,d=2)=>Number.isFinite(v)?v.toLocaleString('vi-VN',{minimumFractionDigits:d,maximumFractionDigits:d}):'—'
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const mean=a=>a.reduce((x,y)=>x+y,0)/a.length
function art(i){
 const bars=(h,w,x)=>h.map((v,j)=>`<rect x="${x+j*w}" y="${131-v}" width="${w-3}" height="${v}" rx="3" opacity="${.35+.6*v/92}"/>`).join('')
 const shape=[
 bars([5,14,32,57,79,93,82,55,31,14,5],14,25)+'<path d="M17 126C65 125 65 29 100 29S136 125 182 126" fill="none" stroke="currentColor" stroke-width="3"/>',
 bars([42,78,56,96,69],29,30)+'<path d="M42 76L71 40L100 62L129 20L158 49" fill="none" stroke="currentColor" stroke-width="3"/>'+[76,40,62,20,49].map((y,j)=>`<circle cx="${42+29*j}" cy="${y}" r="5" stroke="white" stroke-width="2"/>`).join(''),
 '<path d="M23 124L176 27" stroke="currentColor" stroke-width="3.5"/>'+seq(28).map(j=>`<circle cx="${27+j*5.3}" cy="${116-j*3.1+Math.sin(j*7.7)*19}" r="4" opacity=".7"/>`).join(''),
 '<rect x="30" y="25" width="137" height="106" rx="9" fill="white" stroke="currentColor" stroke-width="2"/><path d="M31 46V34Q31 26 40 26H157Q166 26 166 35V46Z"/><path stroke="currentColor" opacity=".35" stroke-width="2" d="M30 67H167M30 88H167M30 109H167M75 46V130M119 46V130"/>'+seq(12).map(j=>`<rect x="${39+j%3*44}" y="${54+21*Math.floor(j/3)}" width="${14+j*7%17}" height="5" rx="2" opacity=".65"/>`).join('')][i]
 return `<svg aria-hidden="true" class="art" viewBox="0 0 200 166" fill="currentColor"><rect x="5" y="4" width="190" height="158" rx="24" fill="var(--bg)"/><path stroke="currentColor" opacity=".18" stroke-dasharray="3 4" d="M20 40H180M20 70H180M20 100H180M20 131H180"/>${shape}</svg>`
}
function style(i){return '--c:'+items[i][4]+';--bg:'+items[i][5]}
function render(){
 const i=items.findIndex(t=>t[0]===location.hash.slice(1))
 document.body.style.cssText=i<0?'':style(i)
 document.title=(i<0?'Lập trình Python nâng cao':items[i][2])+' · DataLab'
 if(i<0)main.innerHTML=`<div class="kicker">Đồ án học phần</div><h1>Lập trình Python nâng cao</h1><p>Chọn một trong bốn bài để bắt đầu trải nghiệm.</p><div class="grid">${items.map(([id,short,title,desc],j)=>`<a class="card" href="#${id}" style="${style(j)}"><span class="badge">BÀI 0${j+1}</span><h2>${title}</h2><p>${desc}</p><b>Mở demo <span>→</span></b>${art(j)}</a>`).join('')}</div>`
 else{
 main.innerHTML=`<nav><a href="#home">← Tổng quan</a>${items.map(([id,name],j)=>`<a class="${i===j?'active':''}" href="#${id}">0${j+1} · ${name}</a>`).join('')}</nav><div class="kicker">Bài 0${i+1}</div><h1>${items[i][2]}</h1><p>${items[i][3]}</p><div id="work"></div>`
 items[i][6]()
 }
 window.scrollTo(0,0)
}
function stats(labels,values){return '<div class="stats">'+labels.map((l,i)=>`<div class="stat">${l}<strong>${values[i]}</strong></div>`).join('')+'</div>'}
function table(headers,rows){
 const row=(r,k)=>'<tr>'+r.map(v=>'<'+k+'>'+esc(v)+'</'+k+'>').join('')+'</tr>'
 return '<div class="scroll"><table><thead>'+row(headers,'th')+'</thead><tbody>'+rows.map(r=>row(r,'td')).join('')+'</tbody></table></div>'
}
function hist(a,n,lo,hi){
 if(hi===lo){lo-=.5;hi+=.5}
 const counts=Array(n).fill(0)
 for(const v of a)counts[Math.min(n-1,Math.floor(n*(v-lo)/(hi-lo)))]++
 return counts.map((v,i)=>[+(lo+i*(hi-lo)/n).toFixed(5),v])
}
function plot(points,type='bar',label=''){
 if(!points.length)return '<p>Không có dữ liệu hợp lệ.</p>'
 const bars=['hist','bar'].includes(type),xs=points.map(p=>p[0]),ys=points.map(p=>p[1])
 let lo=Math.min(...ys,0),hi=Math.max(...ys,0)||1
 const left=Math.min(...xs),right=Math.max(...xs),w=506/points.length
 const x=(v,i)=>bars?64+w*(i+.5):64+506*(right===left?.5:(v-left)/(right-left)),y=v=>221-195*(v-lo)/(hi-lo)
 const txt=(a,b,t,align='middle')=>`<text x="${a}" y="${b}" text-anchor="${align}" fill="#536781" font-size="15">${esc(t)}</text>`
 let s=seq(5).map(i=>{let v=lo+(hi-lo)*i/4;return `<path stroke="#dce4ee" d="M64 ${y(v)}h506"/>`+txt(58,y(v)+5,Number(v.toPrecision(3)),'end')}).join('')
 if(type==='line')s+='<polyline fill="none" stroke="currentColor" stroke-width="2" points="'+points.map(([a,b],i)=>x(a,i)+','+y(b)).join(' ')+'"/>'
 if(!bars)s+=seq(6).map(i=>txt(64+i*101,244,Number((left+i*(right-left)/5).toPrecision(4)))).join('')
 s+=points.map(([a,b],i)=>{
 let u=x(a,i),v=y(b),bw=Math.min(65,w*(type==='hist'?.94:.65))
 return '<g><title>'+esc(a+' → '+Number(b.toPrecision(6)))+'</title>'+(bars?`<rect x="${u-bw/2}" y="${Math.min(v,y(0))}" width="${bw}" height="${Math.abs(v-y(0))}" rx="${bw>15?4:1}"/>`:`<circle cx="${u}" cy="${v}" r="${points.length>500?1.8:4}"/>`)+'</g>'+(bars&&i%Math.ceil(points.length/7)===0?txt(u,244,String(a).slice(0,10)):'')+(bars&&points.length<=10?txt(u,b<0?v+17:v-7,+b.toFixed(2)):'')
 }).join('')
 return `<svg class="chart" style="color:var(--c)" fill="currentColor" viewBox="0 0 600 265">${s}</svg><p style="text-align:center">${esc(label)}</p>`
}
function clt(){
 $('work').innerHTML=`<div class="grid"><section><h3>Video mô phỏng</h3><video controls playsinline poster="cover.jpg" src="clt_simulation.mp4"></video><p>Mỗi lần lấy mẫu, ta chọn ngẫu nhiên n số độc lập từ phân phối đều trên [0, 1] rồi tính trung bình. Lặp lại 5.000 lần để vẽ biểu đồ.</p></section><section><div class="row"><label for="size">Cỡ mẫu</label><output id="n"></output></div><input id="size" type="range" min="1" max="100" value="5"><div id="graph"></div><div class="row"><button id="again" class="primary">Lấy mẫu lại</button><button id="reset">Về n = 1</button></div></section></div><section><h3>Điều gì thay đổi khi tăng n?</h3><p>Thử kéo từ 1 lên 30 rồi 100. Các trung bình mẫu tập trung dần quanh 0,5. Phân phối của chúng gần dạng chuông hơn và sai số chuẩn lý thuyết giảm theo 1/√(12n).</p></section>`
 function run(){
 const n=+$('size').value
 $('n').textContent='n = '+n
 const a=Array.from({length:5000},()=>{let t=0;for(let i=0;i<n;i++)t+=Math.random();return t/n})
 $('graph').innerHTML=plot(hist(a,40,0,1),'hist','Trung bình mẫu · Số lần xuất hiện')+stats(['Trung bình','Sai số chuẩn lý thuyết'],[fmt(mean(a),4),fmt(1/Math.sqrt(12*n),4)])
 }
 $('again').onclick=$('size').oninput=run
 $('reset').onclick=()=>{$('size').value=1;run()}
 run()
}
function scores(){
 const ranks=['Kém','Yếu','Trung bình','Khá','Giỏi']
 $('work').innerHTML='<div class="toolbar"><label for="class">Lớp học</label><select id="class"><option value="">Tất cả lớp</option>'+[...new Set(DATA.scores.map(r=>r[2]))].map(v=>'<option>'+esc(v)+'</option>').join('')+'</select></div><div id="report"></div>'
 function update(){
 const rows=DATA.scores.filter(r=>!$('class').value||r[2]===$('class').value),a=rows.map(r=>r[7])
 const rank=v=>[4,5.5,7,8.5].filter(t=>v>=t).length
 $('report').innerHTML=stats(['Sinh viên','Trung bình','Cao nhất','Tỷ lệ đạt'],[a.length,fmt(mean(a)),fmt(Math.max(...a)),fmt(100*a.filter(v=>v>=4).length/a.length)+'%'])+
 '<div class="grid"><section><h3>Phân phối điểm tổng kết</h3>'+plot(hist(a,10,0,10),'hist','Điểm · Mỗi cột rộng 1 điểm')+'</section><section><h3>Số sinh viên theo xếp loại</h3>'+plot(ranks.map((l,i)=>[l,a.filter(v=>rank(v)===i).length]))+'</section></div><section><h3>Bảng điểm chi tiết</h3>'+table(['Mã SV','Họ tên','Lớp','Chuyên cần','Bài tập','Giữa kỳ','Cuối kỳ','Tổng kết','Xếp loại','Kết quả'],rows.map(r=>[...r.slice(0,7),fmt(r[7]),ranks[rank(r[7])],r[7]>=4?'Đạt':'Không đạt']))+'<details><summary>Cách tính điểm</summary>Chuyên cần 10% · Bài tập 20% · Giữa kỳ 30% · Cuối kỳ 40%. Điểm từ 4,0 là đạt. Các mốc bắt đầu xếp loại Yếu, Trung bình, Khá và Giỏi lần lượt là 4,0, 5,5, 7,0 và 8,5.</details></section>'
 }
 $('class').onchange=update;update()
}
function predict(){
 const fields=[['Giờ học',0,20,.5,6,' giờ'],['Chuyên cần',50,100,1,80,'%'],['Bài tập đã hoàn thành',0,10,1,7,' bài'],['Điểm trước đó',0,10,.1,6.5,' / 10']]
 $('work').innerHTML='<div class="grid"><section><h3>Thông tin học tập</h3>'+fields.map(([l,min,max,step,v],i)=>`<div class="row"><label for="s${i}">${l}</label><output id="o${i}"></output></div><input type="range" id="s${i}" min="${min}" max="${max}" step="${step}" value="${v}">`).join('')+'<button id="reset">Đặt lại</button></section><section><div class="result">Điểm thi dự đoán<br><strong aria-live="polite" id="answer"></strong> / 10</div><h3>Đánh giá trên '+DATA.test+' mẫu kiểm thử</h3>'+stats(['MAE','RMSE','R²'],DATA.metrics.map(v=>fmt(v,4)))+'<p>Mô hình hồi quy tuyến tính học từ '+(DATA.n-DATA.test)+' dòng dữ liệu mô phỏng. Trên tập kiểm thử, dự đoán lệch trung bình khoảng '+fmt(DATA.metrics[0])+' điểm theo trị tuyệt đối.</p><details><summary>Công thức dự đoán</summary>'+fmt(DATA.offset,5)+DATA.coef.map((v,i)=>' + '+fmt(v,5)+' × '+fields[i][0].toLowerCase()).join('')+'. Kết quả giới hạn trong khoảng 0 đến 10.</details></section></div>'
 function run(){
 let v=DATA.offset
 fields.forEach((f,i)=>{const t=+$('s'+i).value;$('o'+i).textContent=t.toLocaleString('vi-VN')+f[5];v+=DATA.coef[i]*t})
 $('answer').textContent=fmt(Math.min(10,Math.max(0,v)))
 }
 fields.forEach((f,i)=>$('s'+i).oninput=run)
 $('reset').onclick=()=>{fields.forEach((f,i)=>$('s'+i).value=f[4]);run()}
 run()
}
function parse(text,delimiter){
 text=text.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n')
 if(!delimiter){
 const head=text.split('\n')[0].replace(/"[^"]*"/g,'')
 delimiter=[',',';','\t','|'].sort((a,b)=>head.split(b).length-head.split(a).length)[0]
 }
 let rows=[],row=[],cell='',quoted=false
 for(let i=0;i<=text.length;i++){
 let ch=text[i]??'\n'
 if(ch==='"'){
 if(quoted&&text[i+1]==='"'){cell+='"';i++}else quoted=!quoted
 }else if(!quoted&&(ch===delimiter||ch==='\n')){
 row.push(cell.trim());cell=''
 if(ch==='\n'){
 if(row.length>1||row[0])rows.push(row)
 row=[]
 if(rows.length>50001)throw Error('Tối đa 50.000 dòng dữ liệu.')
 }
 }else cell+=ch
 }
 if(quoted||rows.length<2||rows.some(r=>r.length!==rows[0].length))throw Error('Kiểm tra tiêu đề, dấu ngoặc kép và dấu phân cách của tệp.')
 if(rows[0].length>100)throw Error('Tối đa 100 cột.')
 return rows
}
function quant(a,p){
 const i=(a.length-1)*p,j=Math.floor(i)
 return a[j]+(a[Math.ceil(i)]-a[j])*(i-j)
}
function box(a){
 const q=[0,.25,.5,.75,1].map(p=>quant(a,p)),x=v=>q[4]===q[0]?300:50+500*(v-q[0])/(q[4]-q[0])
 return `<svg class="chart" viewBox="0 0 600 140"><path stroke="var(--c)" stroke-width="3" d="M${x(q[0])} 70H${x(q[4])} M${x(q[0])} 55v30 M${x(q[4])} 55v30"/><rect x="${x(q[1])}" y="35" width="${x(q[3])-x(q[1])}" height="70" fill="var(--bg)" stroke="var(--c)" stroke-width="2"/><path stroke="var(--c)" stroke-width="4" d="M${x(q[2])} 35v70"/></svg>`+stats(['Min','Q1','Trung vị','Q3','Max'],q.map(v=>fmt(v)))
}
function csv(){
 $('work').innerHTML=`<section><div class="toolbar"><label class="button primary" for="file" tabindex="0">Chọn tệp CSV</label><input type="file" id="file" accept=".csv,.txt" hidden><button id="sample">Dùng dữ liệu mẫu</button>
 <label>Phân cách <select id="sep"><option value="">Tự động</option><option value=",">Phẩy</option><option value=";">Chấm phẩy</option><option value="tab">Tab</option><option value="|">|</option></select></label>
 <label>Thập phân <select id="dec"><option>.</option><option>,</option></select></label></div><p id="msg" role="status"></p><small>Tệp UTF-8 tối đa 3 MB, xử lý ngay trên máy của bạn.</small></section><div id="csvout"></div>`
 let raw=DATA.sample,name='sample_data.csv'
 function read(){
 $('csvout').innerHTML=''
 try{
 const [h,...rows]=parse(raw,$('sep').value==='tab'?'\t':$('sep').value)
 const num=s=>s===''?NaN:Number($('dec').value===','?s.replace(',','.'):s)
 const columns=h.map((_,i)=>rows.map(r=>r[i]).filter(s=>s&&!/^(na|null|nan|n\/a)$/i.test(s)))
 const nums=columns.map(a=>a.map(num).filter(Number.isFinite).sort((a,b)=>a-b))
 const all=seq(h.length),numeric=all.filter(i=>nums[i].length&&nums[i].length===columns[i].length)
 const options=ids=>ids.map(i=>`<option value="${i}">${esc(h[i])}</option>`).join('')
 $('msg').textContent=name+' · '+rows.length+' dòng · '+h.length+' cột · '+numeric.length+' cột số'
 $('csvout').innerHTML=`<section><div class="row"><h3>Xem trước dữ liệu</h3><div class="toolbar"><label><input id="only" type="checkbox"> Chỉ cột số</label><label><input id="idx" type="checkbox"> Chỉ số dòng</label><label>Số dòng <select id="limit"><option>5</option><option selected>10</option><option>20</option><option>50</option><option>100</option></select></label></div></div>
 <details><summary>Chọn cột hiển thị và thống kê</summary><div class="toolbar">${h.map((s,i)=>`<label><input class="col" checked type="checkbox" value="${i}">${esc(s)}</label>`).join('')}</div></details><div id="preview"></div></section>
 <section><h3>Thống kê mô tả</h3><div id="summary"></div></section>
 <section><h3>Trực quan hóa</h3><div class="toolbar"><select id="kind" aria-label="Biểu đồ"><option value="hist">Histogram</option><option value="box">Hộp</option><option value="scatter">Phân tán</option><option value="line">Đường</option><option value="bar">Cột trung bình</option></select>
 <label>X <select id="x"></select></label><label>Y <select id="y">${options(numeric)}</select></label>
 <label id="binlabel">Số lớp <select id="bins">${seq(20).map(i=>'<option>'+5*(i+1)+'</option>').join('')}</select></label></div><div id="chart"></div></section>`
 function refresh(){
 const ids=all.filter(i=>document.querySelectorAll('.col')[i].checked&&(!$('only').checked||numeric.includes(i)))
 const index=$('idx').checked
 $('preview').innerHTML=ids.length?table([...(index?['#']:[]),...ids.map(i=>h[i])],rows.slice(0,+$('limit').value).map((r,j)=>[...(index?[j]:[]),...ids.map(i=>r[i])])):'Hãy chọn ít nhất một cột phù hợp.'
 $('summary').innerHTML=table(['Cột','Hợp lệ','Thiếu','Khác nhau','Trung bình','Độ lệch chuẩn','Min','Q1','Trung vị','Q3','Max'],ids.map(i=>{
 const a=nums[i],m=mean(a)
 return [h[i],columns[i].length,rows.length-columns[i].length,new Set(numeric.includes(i)?a:columns[i]).size,...(numeric.includes(i)?[m,Math.sqrt(a.reduce((s,v)=>s+(v-m)**2,0)/(a.length-1)),...[0,.25,.5,.75,1].map(p=>quant(a,p))].map(v=>fmt(v)):Array(7).fill('—'))]
 }))
 }
 function draw(){
 const k=$('kind').value,y=+$('y').value,a=nums[y],x=+$('x').value
 $('binlabel').hidden=k!=='hist'
 $('x').disabled=['hist','box'].includes(k)
 if(!numeric.length){$('chart').textContent='Không có cột số. Hãy kiểm tra dấu thập phân.';return}
 let out=''
 if(k==='hist')out=plot(hist(a,+$('bins').value,a[0],a.at(-1)),k,h[y]+' · Tần số')
 else if(k==='box')out=box(a)
 else if(k==='bar'){
 const groups=new Map()
 for(const r of rows)if(r[x]&&Number.isFinite(num(r[y]))){
 if(!groups.has(r[x]))groups.set(r[x],[])
 groups.get(r[x]).push(num(r[y]))
 }
 out=plot([...groups].sort(([u],[v])=>u.localeCompare(v,'vi',{numeric:true})).slice(0,30).map(([u,v])=>[u,mean(v)]),k,'Trung bình '+h[y]+' theo '+h[x]+' · Tối đa 30 nhóm')
 }else{
 const pairs=rows.map(r=>[num(r[x]),num(r[y])]).filter(p=>p.every(Number.isFinite))
 out=plot(pairs.slice(0,3000),k,h[y]+' theo '+h[x]+(pairs.length>3000?' · 3.000 điểm đầu':''))
 }
 $('chart').innerHTML=out
 }
 function setX(){$('x').innerHTML=options($('kind').value==='bar'?all:numeric);draw()}
 $('y').selectedIndex=numeric.length-1
 $('kind').onchange=setX
 for(const id of ['x','y','bins'])$(id).onchange=draw
 document.querySelectorAll('.col,#idx,#only,#limit').forEach(e=>e.onchange=refresh)
 refresh();setX()
 }catch(e){$('msg').textContent=e.message}
 }
 $('sep').onchange=$('dec').onchange=read
 $('sample').onclick=()=>{raw=DATA.sample;name='sample_data.csv';$('file').value='';$('sep').value='';$('dec').value='.';read()}
 document.querySelector('[for=file]').onkeydown=e=>{if(e.key==='Enter')$('file').click()}
 $('file').onchange=async e=>{
 const f=e.target.files[0];if(!f)return
 if(f.size>3000000){$('msg').textContent='Tệp vượt 3 MB.';$('csvout').innerHTML='';return}
 raw=await f.text();name=f.name;if($('csvout'))read()
 }
 read()
}
window.onhashchange=render
render()
