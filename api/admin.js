import { requireAdmin } from "../lib/auth.js";

export default function handler(req, res) {
  if (!requireAdmin(req, res)) return;
  if (req.method !== "GET") return res.status(405).send("Method not allowed");

  res.setHeader("Content-Type", "text/html; charset=utf-8");
  return res.status(200).send(String.raw`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Wilco Welding Admin</title>
  <style>
    :root { --ink:#172031; --muted:#667085; --line:#d8dee8; --paper:#fff; --canvas:#f4f6f9; --accent:#d97706; --accent-dark:#a95005; --success:#087443; --danger:#bd2424; }
    * { box-sizing:border-box; }
    body { margin:0; color:var(--ink); background:var(--canvas); font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif; }
    .topbar { background:#111827; color:#fff; border-bottom:4px solid var(--accent); }
    .topbar-inner { width:min(100% - 32px,920px); margin:auto; padding:20px 0; display:flex; align-items:center; gap:12px; }
    .mark { width:38px; height:38px; display:grid; place-items:center; border-radius:10px; background:var(--accent); font-weight:900; }
    .topbar h1 { margin:0; font-size:1.16rem; }.topbar p { margin:3px 0 0; color:#d1d5db; font-size:.86rem; }
    main { width:min(100% - 32px,920px); margin:32px auto 56px; }.intro { margin-bottom:18px; }.intro h2 { margin:0 0 7px; font-size:1.65rem; }.intro p { margin:0; color:var(--muted); line-height:1.5; }
    .card { background:var(--paper); border:1px solid var(--line); border-radius:16px; padding:clamp(20px,4vw,34px); box-shadow:0 12px 30px rgba(16,24,40,.06); }
    .section-title { margin:0 0 4px; font-size:1.08rem; }.section-copy { margin:0 0 24px; color:var(--muted); font-size:.92rem; }
    .grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:18px; }.field { display:flex; flex-direction:column; gap:7px; }.field.wide { grid-column:1 / -1; }
    label { font-size:.9rem; font-weight:700; }.hint { margin:0; color:var(--muted); font-size:.78rem; line-height:1.35; }
    input,textarea { width:100%; border:1px solid #b9c2d0; border-radius:9px; background:#fff; color:var(--ink); padding:11px 12px; font:inherit; outline:none; transition:border-color .15s,box-shadow .15s; }
    input:focus,textarea:focus { border-color:var(--accent); box-shadow:0 0 0 3px rgba(217,119,6,.15); } textarea { min-height:120px; resize:vertical; line-height:1.45; }
    .upload-box { margin-top:26px; padding:18px; border:1px dashed #b9c2d0; border-radius:12px; background:#fbfcfe; }.upload-box h3 { margin:0 0 5px; font-size:1rem; }.upload-row { display:flex; flex-wrap:wrap; align-items:center; gap:10px; margin-top:14px; }input[type="file"] { max-width:330px; padding:8px; background:#fff; }
    button { appearance:none; border:0; border-radius:9px; padding:11px 16px; font:inherit; font-weight:750; cursor:pointer; }.primary { background:var(--accent); color:#fff; }.primary:hover { background:var(--accent-dark); }.secondary { background:#edf1f6; color:#263244; }.secondary:hover { background:#e2e8f0; }.danger { background:#fff; color:var(--danger); border:1px solid #e7a8a8; padding:8px 12px; }.danger:hover { background:#fff1f1; border-color:var(--danger); }button:disabled { cursor:wait; opacity:.65; }
    .footer-actions { margin-top:26px; padding-top:22px; border-top:1px solid var(--line); display:flex; flex-wrap:wrap; align-items:center; gap:14px; }#status { margin:0; min-height:1.4em; color:var(--muted); font-size:.9rem; }.history { margin-top:26px; padding-top:22px; border-top:1px solid var(--line); }.history h3 { margin:0 0 5px; }.history-copy { margin:0 0 13px; color:var(--muted); font-size:.88rem; }.history-list { display:grid; gap:9px; }.history-item { padding:12px 14px; border:1px solid var(--line); border-radius:9px; background:#fbfcfe; display:flex; align-items:center; justify-content:space-between; gap:14px; }.history-details { min-width:0; }.history-item b { display:block; overflow-wrap:anywhere; }.history-item span { color:var(--muted); font-size:.84rem; }#status[data-kind="success"] { color:var(--success); }#status[data-kind="error"] { color:var(--danger); }
    .admin-hub{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:15px}.hub-link{display:block;padding:13px 14px;border:1px solid var(--line);border-radius:9px;background:#fff;color:var(--ink);font-size:.86rem;font-weight:800;text-decoration:none}.hub-link:hover,.active-hub{border-color:var(--accent);background:#fff4e8;color:var(--accent-dark)}@media (max-width:640px) { .grid { grid-template-columns:1fr; }.topbar-inner { padding:16px 0; }main { margin-top:24px; }.footer-actions { align-items:stretch; flex-direction:column; }.footer-actions button { width:100%; } }
  </style>
</head>
<body>
  <header class="topbar"><div class="topbar-inner"><div class="mark">W</div><div><h1>Wilco Welding Admin</h1><p>Publish new posts and keep your complete blog history.</p></div></div></header>
  <main>
    <div class="intro"><h2>Admin Hub</h2><p>Choose the part of the website you want to update.</p><div class="admin-hub"><a class="hub-link active-hub" href="/admin">BLOG POSTS</a><a class="hub-link" href="/hero-admin">HOME HERO</a><a class="hub-link" href="/aws-admin">AWS PAGE</a><a class="hub-link" href="/wilco-admin">WILCO PAGE</a><a class="hub-link" href="/events-admin">UPCOMING EVENTS</a><a class="hub-link" href="/partners-admin">PARTNERS &amp; EMPLOYERS</a><a class="hub-link" href="/resources-admin">STUDENT RESOURCES</a><a class="hub-link" href="/resources-admin#alumni">ALUMNI</a><a class="hub-link" href="#articleAdmin">ARTICLES</a><a class="hub-link" href="/page-heroes-admin">PAGE HEROES</a></div></div>    <div class="intro"><h2>Blog posts</h2><p>Publish a new post or update the newest post. Every post is saved. The newest three appear on the Blog page, and the full history is available in the Blog Archive.</p></div>
    <section class="card">
      <h3 class="section-title">Current blog post</h3><p class="section-copy">The newest post is featured on the Home page. Older posts remain below it.</p>
      <div class="grid">
        <div class="field"><label for="eyebrow">Small heading</label><input id="eyebrow" placeholder="Example: Wilco Welding"></div>
        <div class="field"><label for="button">Button text</label><input id="button" placeholder="Example: Get a quote"></div>
        <div class="field wide"><label for="title">Main heading</label><input id="title" placeholder="Your main homepage message"></div>
        <div class="field wide"><label for="description">Description</label><textarea id="description" placeholder="Tell visitors about your work."></textarea></div>
        <div class="field wide"><label for="image">Photo web address</label><input id="image" type="url" placeholder="This fills in after a photo upload."><p class="hint">You can paste an image address, or upload a photo below.</p></div><div class="field"><label for="eventDate">Event date (optional)</label><input id="eventDate" type="date"><p class="hint">Add a date to automatically include this post in Upcoming Events.</p></div>
      </div>
      <div class="upload-box"><h3>Upload a photo</h3><p class="hint">JPG, PNG, WebP, GIF, HEIC, or HEIF, up to 10 MB. HEIC/HEIF photos are converted to JPG automatically. Uploading places the photo online; then press Save to show it on the website.</p><div class="upload-row"><input id="file" type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/heic,image/heif,.heic,.heif"><button class="secondary" id="up" type="button">Upload photo</button></div></div>
      <div class="history"><h3>Saved posts</h3><p class="history-copy">Every post is saved. The newest three appear on the Blog page; older posts remain available in the <a href="/blog-archive.html" target="_blank" rel="noopener noreferrer">Blog Archive ↗</a>.</p><div class="history-list" id="historyList"></div></div><div class="footer-actions"><button class="secondary" id="newPost" type="button">Create new post</button><button class="primary" id="save" type="button">Save changes</button><p id="status" aria-live="polite">Loading current content…</p></div>
    </section>
    <section class="card" id="articleAdmin" style="margin-top:24px">
<h2>Articles</h2><p class="section-copy">Create and edit full articles for <a href="/articles.html" target="_blank" rel="noopener">the Articles page</a>. Save to publish.</p>
<div id="articleItems"></div>
<div class="footer-actions"><button class="secondary" id="addArticle" type="button">Add Article</button><button class="primary" id="saveArticles" type="button" disabled>Save Articles</button><p id="articleStatus" aria-live="polite">Loading…</p></div>
</section>
  </main>
  <script>
    const fields = ["eyebrow","title","description","button","image","eventDate"];
    const get = (id) => document.getElementById(id);
    const status = get("status");
    let blog = {};
    let blogPosts = [];
    let creatingNew = false;
    let loadedOk = false;
    get("save").disabled = true;
    function setStatus(message,kind) { status.textContent = message; status.dataset.kind = kind || ""; }
    function readForm() {
      const post = {};
      for (const key of fields) post[key] = get(key).value.trim();
      return post;
    }
    function fillForm(post) {
      for (const key of fields) get(key).value = post?.[key] || "";
    }
    function renderHistory() {
      const list = get("historyList");
      const previous = blogPosts.slice(1);
      list.replaceChildren();
      if (!previous.length) {
        const item=document.createElement("div"); item.className="history-item";
        const span=document.createElement("span"); span.textContent="No previous posts yet. New posts will be saved here automatically."; item.appendChild(span); list.appendChild(item); return;
      }
      previous.forEach((post,index)=>{
        const item=document.createElement("div"); item.className="history-item";
        const details=document.createElement("div"); details.className="history-details";
        const b=document.createElement("b"); b.textContent=post.title||"Untitled post";
        const span=document.createElement("span"); span.textContent="Archived post "+(index+1);
        const remove=document.createElement("button"); remove.type="button"; remove.className="danger"; remove.textContent="Delete";
        remove.setAttribute("aria-label","Delete archived post: "+(post.title||"Untitled post"));
        remove.addEventListener("click",()=>deleteArchivedPost(post,remove));
        details.append(b,span); item.append(details,remove); list.appendChild(item);
      });
    }
    async function deleteArchivedPost(post,button) {
      if(!loadedOk) return setStatus("Wait for the current posts to load before deleting a post.","error");
      const title=post.title||"Untitled post";
      if(!window.confirm('Permanently delete the archived post "'+title+'"? This cannot be undone.')) return;
      button.disabled=true; setStatus("Deleting archived post…");
      try {
        const response=await fetch("/api/update-content",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({sha:window.__contentSha,deleteBlogPostId:post.id})});
        const result=await response.json().catch(() => ({}));
        if(!response.ok) throw new Error(result.error||"Could not delete the archived post.");
        window.__contentSha=result.sha||window.__contentSha;
        blogPosts=blogPosts.filter((saved,index)=>index===0||saved.id!==post.id);
        renderHistory();
        setStatus('Deleted archived post "'+title+'". Vercel is deploying the change.',"success");
      } catch(error) { setStatus("Delete error: "+error.message,"error"); button.disabled=false; }
    }
    async function loadContent() {
      try {
        const response = await fetch("/api/update-content",{cache:"no-store"});
        if (!response.ok) throw new Error("Could not load the current content.");
        const content = await response.json(); window.__contentSha=content.__sha||"";
        const current = content.blog || {};
        blogPosts = Array.isArray(current.posts) && current.posts.length ? current.posts : [current];
        blog = blogPosts[0] || {};
        fillForm(blog);
        renderHistory(); loadedOk=true; get("save").disabled=false;
        setStatus("Current post loaded.","success");
      } catch (error) { setStatus("Error: " + error.message,"error"); }
    }
    get("newPost").addEventListener("click", () => {
      if(!loadedOk) return setStatus("Wait for the current posts to load before creating a post.","error");
      creatingNew = true;
      fillForm({ eyebrow:"WILCO WELDING NEWS", button:"READ MORE" });
      get("title").focus();
      setStatus("New post ready. Add your details, then press Save changes.","success");
    });
    get("up").addEventListener("click",async () => {
      const file = get("file").files[0];
      if (!file) return setStatus("Choose a photo before uploading.","error");
      if (file.size > 10 * 1024 * 1024) return setStatus("That photo is larger than 10 MB.","error");
      const button = get("up"); button.disabled = true; setStatus("Uploading photo…");
      try {
        const safeName=file.name.replace(/[^A-Za-z0-9._-]+/g,"-");
        const response=await fetch("/api/upload?direct=1&filename="+encodeURIComponent(safeName),{
          method:"POST",
          headers:{"Content-Type":file.type||"application/octet-stream"},
          body:file,
          credentials:"same-origin"
        });
        const result=await response.json().catch(()=>({}));
        if(!response.ok) throw new Error(result.error||"Could not upload the photo.");
        get("image").value = result.url || "";
        if(!get("image").value) throw new Error("Upload finished but no image URL was returned.");
        setStatus("Photo uploaded. Press Save changes to publish it.","success");
      } catch (error) { setStatus("Upload error: " + (error?.message || "Could not upload the photo. Reload the Admin page and try again."),"error"); }
      finally { button.disabled = false; }
    });
    get("save").addEventListener("click",async () => {
      const button = get("save");
      if(!loadedOk) return setStatus("The current post history did not load. Reload before saving.","error");
      button.disabled = true;
      const nextBlog = readForm();
      const nextPosts = creatingNew ? [nextBlog, ...blogPosts] : [nextBlog, ...blogPosts.slice(1)];
      setStatus("Saving changes…");
      try {
        let response = await fetch("/api/update-content",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({sha:window.__contentSha,blog:nextBlog,blogPosts:nextPosts})});
        let result = await response.json().catch(() => ({}));
        if(response.status===409){
          const fresh=await fetch("/api/update-content",{cache:"no-store"});
          if(fresh.ok){
            const current=await fresh.json();
            window.__contentSha=current.__sha||window.__contentSha;
            response=await fetch("/api/update-content",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({sha:window.__contentSha,blog:nextBlog,blogPosts:nextPosts})});
            result=await response.json().catch(()=>({}));
          }
        }
        if (!response.ok) throw new Error(result.error || "Could not save your changes.");
        window.__contentSha=result.sha||window.__contentSha;
        blog=nextBlog; blogPosts=nextPosts; creatingNew = false;
        try {
          const refreshed=await fetch("/api/update-content",{cache:"no-store"});
          if(refreshed.ok){
            const current=await refreshed.json();
            window.__contentSha=current.__sha||window.__contentSha;
            const savedBlog=current.blog||{};
            blogPosts=Array.isArray(savedBlog.posts)&&savedBlog.posts.length?savedBlog.posts:[savedBlog];
            blog=blogPosts[0]||nextBlog;
            fillForm(blog);
          }
        } catch {}
        renderHistory();
        setStatus("Saved to GitHub. Vercel is deploying the change.","success");
      } catch (error) { setStatus("Save error: " + error.message,"error"); }
      finally { button.disabled = false; }
    });
    loadContent();
  </script>
  <script type="module">
import { upload } from "https://esm.sh/@vercel/blob@2.0.0/client";
const items=document.getElementById("articleItems"),status=document.getElementById("articleStatus"),save=document.getElementById("saveArticles");let sha="";
function message(m){status.textContent=m}
function add(a={}){
 const box=document.createElement("div");box.className="upload-box";box.dataset.id=a.id||"";
 box.innerHTML='<div class="grid"><div class="field wide"><label>Article title</label><input class="article-title"></div><div class="field"><label>Author</label><input class="article-author"></div><div class="field"><label>Publication date</label><input class="article-date" type="date"></div><div class="field wide"><label>Short summary</label><textarea class="article-summary" style="min-height:75px"></textarea></div><div class="field wide"><label>Full article</label><textarea class="article-body" style="min-height:260px"></textarea></div><div class="field wide"><label>Cover photo URL</label><input class="article-image" type="url"><label>Or upload cover photo</label><input class="article-file" type="file" accept="image/jpeg,image/png,image/webp,image/gif"><div class="upload-row"><button class="secondary article-upload" type="button">Upload Photo</button><button class="danger article-remove" type="button">Delete Article</button></div></div></div>';
 for(const key of ["title","author","date","summary","body","image"])box.querySelector(".article-"+key).value=a[key]||"";
 box.querySelector(".article-remove").onclick=()=>{if(confirm("Remove this article? Click Save Articles to publish the removal."))box.remove()};
 box.querySelector(".article-upload").onclick=async()=>{const file=box.querySelector(".article-file").files[0];if(!file)return message("Choose a photo first.");if(file.size>10*1024*1024)return message("Photo must be under 10 MB.");try{message("Uploading photo…");const b=await upload("uploads/article-"+Date.now()+"-"+file.name,file,{access:"public",handleUploadUrl:"/api/upload"});box.querySelector(".article-image").value=b.url;message("Photo uploaded. Save Articles to publish.")}catch(e){message("Upload error: "+e.message)}};
 items.append(box)
}
document.getElementById("addArticle").onclick=()=>add({date:new Date().toISOString().slice(0,10)});
async function load(){try{const r=await fetch("/api/update-content",{cache:"no-store"});if(!r.ok)throw Error("Unable to load articles");const c=await r.json();sha=c.__sha||"";(Array.isArray(c.articles)?c.articles:[]).forEach(add);save.disabled=false;message("Articles loaded.")}catch(e){message("Error: "+e.message)}}
save.onclick=async()=>{const articles=[...items.children].map(b=>{const a={id:b.dataset.id};for(const key of ["title","author","date","summary","body","image"])a[key]=b.querySelector(".article-"+key).value.trim();return a}).filter(a=>a.title);save.disabled=true;try{message("Saving…");const r=await fetch("/api/update-content",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({sha,articles})});const x=await r.json().catch(()=>({}));if(!r.ok)throw Error(x.error||"Could not save");sha=x.sha||sha;message("Articles saved. Vercel will publish the update.")}catch(e){message("Save error: "+e.message)}finally{save.disabled=false}};
load();
</script>
</body>
</html>`);
}
