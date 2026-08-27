const user = "Pastalikek65"
let repos = []
let sortBy = "stars"

async function fetchRepos() {
  const res = await fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=updated`, {
    headers: { Accept: "application/vnd.github+json" }
  })
  if (res.status === 403 || res.status === 429) throw new Error(`rate limited (${res.status}) — try again in a minute or add token`)
  if (!res.ok) throw new Error(`github ${res.status}`)
  repos = await res.json()
  render()
}

function sortRepos(list, by) {
  const a = [...list]
  if (by === "name") return a.sort((x,y)=>x.name.localeCompare(y.name))
  if (by === "updated") return a.sort((x,y)=>y.updated_at.localeCompare(x.updated_at))
  if (by === "forks") return a.sort((x,y)=>y.forks_count - x.forks_count)
  return a.sort((x,y)=>y.stargazers_count - x.stargazers_count)
}

function render() {
  const grid = document.getElementById("grid")
  const filter = document.getElementById("filter").value.toLowerCase()
  let list = sortRepos(repos, sortBy)
  if (filter) list = list.filter(r=>r.name.toLowerCase().includes(filter))
  document.getElementById("status").textContent = `${list.length} repos • sorted by ${sortBy}${filter?` • filter "${filter}"`:""}`
  grid.innerHTML = list.map(r=>`
    <a href="${r.html_url}" target="_blank" class="block border border-zinc-800 rounded-lg p-4 hover:border-zinc-600 bg-zinc-900/50">
      <div class="flex justify-between gap-2">
        <h3 class="font-semibold text-zinc-100 truncate">${r.name}</h3>
        <span class="text-xs px-2 py-1 rounded bg-zinc-800 text-zinc-400">${r.language||"—"}</span>
      </div>
      <p class="text-sm text-zinc-400 mt-2 line-clamp-2 h-10">${r.description||"No description"}</p>
      <div class="flex gap-4 mt-3 text-xs text-zinc-500">
        <span>★ ${r.stargazers_count}</span><span>⑂ ${r.forks_count}</span><span>${new Date(r.updated_at).toLocaleDateString()}</span>${r.fork?'<span class="text-amber-400">fork</span>':""}
      </div>
    </a>
  `).join("")
}

document.querySelectorAll(".sort-btn").forEach(btn=>{
  btn.addEventListener("click", ()=>{
    sortBy = btn.dataset.sort
    document.querySelectorAll(".sort-btn").forEach(b=>{b.className="sort-btn px-3 py-1 rounded text-sm bg-zinc-800"})
    btn.className="sort-btn px-3 py-1 rounded text-sm bg-white text-black"
    render()
  })
})
document.getElementById("filter").addEventListener("input", render)
fetchRepos().catch(e=>{document.getElementById("status").textContent="Failed to fetch: "+e.message})
