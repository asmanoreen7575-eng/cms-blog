const form = document.getElementById('blogForm');
const formTitle = document.getElementById('formTitle');
const saveBtn = document.getElementById('saveBtn');
const previewImage = document.getElementById('previewImage');
const imageInput = document.getElementById('image');

let blogs = JSON.parse(localStorage.getItem('blogs')) || [];
const params = new URLSearchParams(window.location.search);
const blogId = params.get('id');

// Preview uploaded image
imageInput.addEventListener('change', function () {
  const file = this.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = e => {
      previewImage.src = e.target.result;
      previewImage.style.display = 'block';
    };
    reader.readAsDataURL(file);
  }
});

// If editing, load existing blog
if (blogId) {
  const blog = blogs.find(b => b.id == blogId);
  if (blog) {
    document.getElementById('title').value = blog.title;
    document.getElementById('content').value = blog.content;
    previewImage.src = blog.image || '';
    if (blog.image) previewImage.style.display = 'block';
    document.getElementById('blogId').value = blog.id;
    formTitle.textContent = 'Edit Blog';
    saveBtn.textContent = 'Update Blog';
  } else {
    alert('Blog not found!');
    window.location.href = 'index.html';
  }
}

// Handle submit
form.addEventListener('submit', function (e) {
  e.preventDefault();

  const title = document.getElementById('title').value.trim();
  const content = document.getElementById('content').value.trim();
  const id = document.getElementById('blogId').value;
  const imageSrc = previewImage.src || '';

  if (!title || !content) {
    alert('Please fill all fields.');
    return;
  }

  if (id) {
    // Edit existing blog
    blogs = blogs.map(blog => {
      if (blog.id == id) {
        return { ...blog, title, content, image: imageSrc, date: new Date().toLocaleString() };
      }
      return blog;
    });
    alert('Blog updated successfully!');
  } else {
    // Add new blog
    const newBlog = {
      id: Date.now(),
      title,
      content,
      image: imageSrc,
      date: new Date().toLocaleString()
    };
    blogs.push(newBlog);
    alert('Blog added successfully!');
  }

  localStorage.setItem('blogs', JSON.stringify(blogs));
  window.location.href = 'index.html';
});
