const orca = document.querySelector('.orca');
let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;

// 当前虎鲸的位置
let orcaX = window.innerWidth / 2;
let orcaY = window.innerHeight / 2;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animate() {
  // 平滑移动 (插值)
  orcaX += (mouseX - orcaX) * 0.05;
  orcaY += (mouseY - orcaY) * 0.05;

  // 更新位置 & 角度
  orca.style.left = orcaX + 'px';
  orca.style.top = orcaY + 'px';

  const dx = mouseX - orcaX;
  const dy = mouseY - orcaY;
  const angle = Math.atan2(dy, dx) * (180 / Math.PI);

  orca.style.transform = `translate(-50%, -50%) rotate(${angle}deg)`;

  requestAnimationFrame(animate);
}

animate();
