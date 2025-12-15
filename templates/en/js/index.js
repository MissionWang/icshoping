$(document).ready(function() {
	
	$("#searchshowT").click(function(){
	$(".searchshow").slideToggle();
	});	
	

	
	$(".main_visual .owl-carousel").owlCarousel({
        margin: 0,
        nav: true,
        loop: true,
        autoplay:true,
        autoplayTimeout:3000,
        smartSpeed:1000,
        responsive: {
          0: {
            items: 1
          },
        }
    });

$

	
	$(".main_visual1 .owl-carousel").owlCarousel({
        margin: 40,
        nav: true,
        loop: true,
        autoplay:true,
        autoplayTimeout:3000,
       
        smartSpeed:1000,
       responsive: {
          1280: {
            items: 3
          },
           375: {
            items: 1
          }
          ,
          
        }
    });

	
	$(".main_visual2 .owl-carousel").owlCarousel({
        margin: 20,
        nav: true,
        loop: true,
        autoplay:true,
        autoplayTimeout:3000,
       
        smartSpeed:1000,
       responsive: {
          1280: {
            items: 3
          },
           375: {
            items: 2
          }
          ,
          
        }
    });
	

	jQuery.jqtab = function(tabtit,tab_conbox,shijian) {
		$(tab_conbox).find(".inApplist").hide();
		$(tabtit).find("a:first").addClass("thistab").show(); 
		$(tab_conbox).find(".inApplist:first").show();

		$(tab_conbox).find(".inAppList").hide();
		$(tabtit).find("a:first").addClass("thistab").show(); 
		$(tab_conbox).find(".inAppList:first").show();
	
		$(tabtit).find("a").bind(shijian,function(){
		  $(this).addClass("thistab").siblings("a").removeClass("thistab"); 
			var activeindex = $(tabtit).find("a").index(this);
			$(tab_conbox).children().eq(activeindex).show().siblings().hide();
			return false;
		});
	
	};
	/*调用方法如下：*/
	$.jqtab("#tabs","#tab_conbox","click");
	$.jqtab("#tabs1","#tab_conbox1","click");
});





/*返回顶部*/
$(window).scroll(function() {
	if ($(window).scrollTop() >= 100) {
		$('.gotop').fadeIn();

	} else {
		$('.gotop').fadeOut();

	}

});





$(function(){
  
   
	
    $('.job-warp li').eq(0).addClass('on');
    $('.job-warp li').eq(0).find('.warp').slideDown();
    $('.job-warp li .title').on('click',function(){
        var _this=$(this).parent('li');
        if ($(_this).hasClass('on')) {
            $(_this).removeClass('on');
            $(_this).find('.warp').slideUp();
        }else{
            $(_this).addClass('on').siblings('li').removeClass('on');
            $(_this).find('.warp').slideDown().parent('li').siblings('li').find('.warp').slideUp();
        }
    })



})



$(function() {
	$(".gotop").click(function() {
		$("html ,body").stop().animate({
			scrollTop: 0
		}, 1000);

	});
});


$(window).scroll(function() {
	if ($(window).scrollTop() >= 50) {
		$('.HeaderBg').addClass("current");
		

	} else {
		$('.HeaderBg').removeClass("current");

	}

});


$(function () {
	
		$(".m-menu .icon").click(function () {
			$(".m-menu .drop-down").stop(true).slideToggle();
			$(".m-menu .subnav").hide();
		});
		$(".m-menu .drop-down>ul>li>a").on("click", function () {
			var box_ = $(this).next(".subnav");
			if (box_.is(":hidden")) {
				$(".m-menu .subnav").hide();
				box_.slideDown();
			} else {
				box_.hide();
			}
		})
	})

