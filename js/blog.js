const params = new URLSearchParams(window.location.search);
const blogId = parseInt(params.get('id'));
const blogs = JSON.parse(localStorage.getItem('blogs')) || [];
const blog = blogs.find(b => b.id === blogId);
const container = document.getElementById('blogContainer');

if (blog) {
  container.innerHTML = `
    <div class="card shadow-sm p-4">
      <img src="${blog.image || 'https://via.placeholder.com/800x400?text=No+Image'}" class="img-fluid mb-4 rounded">
      <h2>${blog.title}</h2>
      <small class="text-muted">${blog.date}</small>
      <hr>
      <p class="mt-3" style="white-space:pre-line;">${blog.content}</p>
      <a href="index.html" class="btn btn-secondary mt-4">← Back to Blogs</a>
    </div>
  `;
} else {
  container.innerHTML = `<p class="text-center text-danger">Blog not found!</p>`;
}
