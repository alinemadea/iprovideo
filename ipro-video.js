// script.js

document.getElementById('signin-btn').addEventListener('click', function () {
  alert('Sign In button clicked!') // Replace with actual sign-in logic
})

document.getElementById('signup-btn').addEventListener('click', function () {
  alert('Sign Up button clicked!') // Replace with actual sign-up logic
})

const previews = document.querySelectorAll('.video-preview')

previews.forEach((preview) => {
  const video = preview.querySelector('video')

  preview.addEventListener('mouseenter', () => {
    video.currentTime = 0 // recommence au début
    video.play()
  })

  preview.addEventListener('mouseleave', () => {
    video.pause()
  })
})
