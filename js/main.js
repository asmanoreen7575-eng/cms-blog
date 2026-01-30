const blogList = document.getElementById('blogList');

if (!localStorage.getItem('blogs') || JSON.parse(localStorage.getItem('blogs')).length === 0) {
  const defaultBlogs = [
    {
      id: Date.now() + 1,
      title: "The Secret to Staying Productive While Working From Home",
      content: `Working from home can be both a blessing and a challenge.
Without the structure of an office, it’s easy to lose focus — but with a few small habits, you can stay productive all day long!

1. Set up a dedicated workspace — even a small desk in a quiet corner works.
2. Take short breaks every 60–90 minutes to refresh your mind.
3. Plan your day each morning using a simple to-do list.
4. Keep your phone away during focused work sessions.
5. Stay connected with your team using quick video check-ins.

Remember, consistency is key — not perfection.`,
      image: "https://images.unsplash.com/photo-1591382696684-38c427c7547a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8d29yayUyMGZyb20lMjBob21lfGVufDB8fDB8fHww",
      date: "January 30, 2026"
    },
    {
      id: Date.now() + 2,
      title: "5 Tips to Learn JavaScript Faster",
      content: `Learning JavaScript can feel overwhelming — but it doesn’t have to be.
Here are 5 powerful tips to help you learn faster:

1. Practice daily, even for 20 minutes.
2. Build small projects — not just read tutorials.
3. Understand *why* something works, not just *how*.
4. Read other developers’ code.
5. Use browser DevTools — they’re your best friend.

Remember, progress comes from consistency, not speed.`,
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=60",
      date: "January 28, 2026"
    },
    {
      id: Date.now() + 3,
      title: "The Art of Minimalist Photography",
      content: `Minimalist photography is all about simplicity and emotion.
Use negative space to draw focus, shoot in natural light, and capture one strong subject.
Sometimes, less truly is more.`,
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=60",
      date: "January 25, 2026"
    },
    {
      id: Date.now() + 4,
      title: "Why E-Commerce is the Future of Small Business",
      content: `E-commerce is no longer a trend — it’s a must-have for any modern business.
With low startup costs, global reach, and data-driven marketing tools, online stores empower entrepreneurs like never before.
Start small, build trust, and scale smart!`,
      image: "https://images.unsplash.com/photo-1586880244406-556ebe35f282?auto=format&fit=crop&w=1200&q=60",
      date: "January 20, 2026"
    },
    {
      id: Date.now() + 5,
      title: "The Science of Music and Focus",
      content: `Music can deeply affect your productivity.
Lo-fi beats, classical tracks, or nature sounds can improve concentration and reduce stress.
Next time you work, try pairing focus playlists with deep breathing — it works wonders.`,
      image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=60",
      date: "January 18, 2026"
    },
    {
      id: Date.now() + 6,
      title: "How to Stay Motivated as a Developer",
      content: `Every developer faces burnout or frustration at some point.
The secret? Keep learning, join communities, and celebrate small wins.
Code something fun every week — it reminds you why you started.`,
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=60",
      date: "January 15, 2026"
    }
  ];

  localStorage.setItem('blogs', JSON.stringify(defaultBlogs));
  console.log("Added 6 default blogs to LocalStorage!");
}

const blogs = JSON.parse(localStorage.getItem('blogs')) || [];

function renderBlogs() {
  blogList.innerHTML = '';

  if (blogs.length === 0) {
    blogList.innerHTML = '<p class="text-center">No blogs yet. <a href="admin.html">Add one now</a>.</p>';
    return;
  }

  blogs.slice().reverse().forEach(blog => {
    blogList.innerHTML += `
      <div class="col-md-4 d-flex">
        <div class="card h-100 shadow-sm w-100">
          <img src="${blog.image || 'https://via.placeholder.com/600x400?text=No+Image'}" class="card-img-top" style="height:200px; object-fit:cover;">
          <div class="card-body d-flex flex-column">
            <h5 class="card-title">${blog.title}</h5>
            <small class="text-muted">${blog.date}</small>
            <p class="card-text mt-2 flex-grow-1">${blog.content.substring(0, 100)}...</p>
          </div>
          <div class="card-footer bg-transparent border-0 text-center pb-3">
            <a href="blog.html?id=${blog.id}" class="btn btn-sm btn-outline-primary">Read</a>
            <a href="admin.html?id=${blog.id}" class="btn btn-sm btn-warning ms-2">Edit</a>
            <button class="btn btn-sm btn-danger ms-2" onclick="deleteBlog(${blog.id})">Delete</button>
          </div>
        </div>
      </div>
    `;
  });
}

function deleteBlog(id) {
  if (confirm('Are you sure you want to delete this blog?')) {
    const updated = blogs.filter(blog => blog.id !== id);
    localStorage.setItem('blogs', JSON.stringify(updated));
    location.reload();
  }
}

renderBlogs();
