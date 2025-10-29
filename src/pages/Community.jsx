import { useState } from 'react'

export function Community() {
  const [posts, setPosts] = useState([
    { id: 1, author: 'Ravi', text: 'Best time to sow wheat in Punjab?', likes: 4, comments: [{ id: 11, author: 'Simran', text: 'Late Oct to Nov is good.' }] },
    { id: 2, author: 'Asha', text: 'Drip irrigation tips for sugarcane?', likes: 7, comments: [] },
  ])
  const [text, setText] = useState('')

  function addPost() {
    if (!text.trim()) return
    setPosts([{ id: Date.now(), author: 'You', text, likes: 0, comments: [] }, ...posts])
    setText('')
  }

  function likePost(id) {
    setPosts(p => p.map(x => x.id === id ? { ...x, likes: x.likes + 1 } : x))
  }

  function addComment(id, comment) {
    setPosts(p => p.map(x => x.id === id ? { ...x, comments: [...x.comments, { id: Date.now(), author: 'You', text: comment }] } : x))
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <h2 className="text-2xl font-bold mb-6">Farmer Community</h2>
      <div className="p-4 rounded-xl border border-gray-200 dark:border-gray-800 mb-6">
        <textarea value={text} onChange={e=>setText(e.target.value)} placeholder="Share a tip or ask a question..." className="w-full h-24 p-3 rounded-md border bg-transparent" />
        <div className="flex justify-end mt-2">
          <button onClick={addPost} className="px-4 py-2 rounded-md ag-gradient text-white">Post</button>
        </div>
      </div>
      <div className="grid gap-4">
        {posts.map(p => (
          <Post key={p.id} post={p} onLike={()=>likePost(p.id)} onComment={(c)=>addComment(p.id, c)} />
        ))}
      </div>
    </div>
  )
}

function Post({ post, onLike, onComment }) {
  const [comment, setComment] = useState('')
  return (
    <div className="p-4 rounded-xl border border-gray-200 dark:border-gray-800">
      <div className="font-medium">{post.author}</div>
      <div className="mt-2">{post.text}</div>
      <div className="mt-3 flex items-center gap-3 text-sm">
        <button onClick={onLike} className="px-3 py-1.5 rounded-md border">Like ({post.likes})</button>
      </div>
      <div className="mt-4 grid gap-2">
        {post.comments.map(c => (
          <div key={c.id} className="text-sm text-gray-700 dark:text-gray-300"><span className="font-medium">{c.author}:</span> {c.text}</div>
        ))}
      </div>
      <div className="mt-3 flex gap-2">
        <input value={comment} onChange={e=>setComment(e.target.value)} placeholder="Write a comment" className="flex-1 px-3 py-2 rounded-md border bg-transparent" />
        <button onClick={()=>{ if(comment.trim()){ onComment(comment); setComment('') } }} className="px-3 py-2 rounded-md border">Reply</button>
      </div>
    </div>
  )
}


