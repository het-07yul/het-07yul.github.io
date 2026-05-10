// 平滑滚动导航
document.querySelectorAll('.nav-list a').forEach(anchor => {
    anchor.addEventListener('click', function(e){
        e.preventDefault();
        const targetId = this.getAttribute('href');
        document.querySelector(targetId).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// 按钮点击提示
document.querySelector('.btn').addEventListener('click',function(){
    alert('欢迎了解我的更多信息！');
});