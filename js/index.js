jQuery(function(jQuery){
	// Header hover
	$("#header").on("mouseenter", function(){
		$(this).addClass("on");
	}).on("mouseleave", function(){
		$(this).removeClass("on");
	});
}); 



$(document).ready(function(){		
	// 사이트맵 gnb 사용
	$(".nav-menu").html($("#gnb").html());
	// 1뎁스 메뉴 href 미적용
	$('.nav-menu > ul > li > a').click(function(e) { e.preventDefault(); });
	// 1뎁스 메뉴에 span 추가
	$('.nav-menu > ul > li > a').wrap('<span></span>');
	// site map
	$("a.sitemap-btn").click(function(e){
		$("html").addClass("sitemap-opened"); 
	});
	$(".sitemap-close").click(function(e){
		$("html").removeClass("sitemap-opened"); 
	});
	
	$(".nav-menu > ul > li > span").click(function(){
		t = $(this).parent('li');

        if (t.hasClass('m2') || t.hasClass('m3') || t.hasClass('m4') || t.hasClass('m5') || t.hasClass('m6') || t.hasClass('m7') || t.hasClass('m8')) {
            // 링크로 바로 이동
            window.location.href = t.find('a').attr('href');
        } else {
            // 일반 항목의 클릭 동작
            if (t.hasClass('active')) {
                t.removeClass('active');
                t.find('.submenu').slideUp('fast');
            } else {
                $(".nav-menu > ul > li").removeClass('active');
                t.addClass('active');
                if (t.find('div').hasClass('submenu')) {
                    $(".nav-menu .submenu").slideUp('fast');            
                    t.find('.submenu').slideDown('fast');
                    return false;
                }    
            }
        }
	});
	

	
	var prevScrollTop = 0;
	document.addEventListener('scroll',function(){
		var nowScrollTop = $(window).scrollTop()
		if(nowScrollTop > prevScrollTop){
			$('#header').removeClass('active');
			$('#header').addClass('hide');
		}
		else{			
			$('#header').addClass('active');
			$('#header').removeClass('hide');

		}
		prevScrollTop = nowScrollTop;
	});

	// scroll-top
	if (jQuery('.scroll-top').length){
		var $topBtn = $('.scroll-top');
		$topBtn.hide();
		jQuery(window).scroll(function(e){
			var $topBtnSp = $(this).scrollTop();
			if($topBtnSp >= 400){
				$topBtn.fadeIn();
			}
			else {
				$topBtn.fadeOut();
			}
		});
	}

	// quick-menu
	if (jQuery('.quick-menu').length) {
		var $quickBtn = $('.quick-menu');
		$quickBtn.hide();
		jQuery(window).scroll(function(e) {
			var scrollTop = $(this).scrollTop();
			var windowHeight = $(this).height();
        
			if (scrollTop >= 400 && scrollTop <= ($(document).height() - windowHeight - 500)) {
				$quickBtn.fadeIn();
			} else {
				$quickBtn.fadeOut();
			}
		});
	}
	
});	//End