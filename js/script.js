/*-----------------start navbar--------------------*/
let icon = document.querySelector('#togglicon');
let menu = document.querySelector('#navbarSupportedContent');

menu.addEventListener('show.bs.collapse', () => {
  icon.src = 'img/icon/close.svg';
});

menu.addEventListener('hide.bs.collapse', () => {
  icon.src = 'img/icon/menu.svg';
});


// document.getElementById('file-icon').addEventListener('click', function() {
//   document.getElementById('file-input').click();
// });

/*------------navsticky----------------------*/
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', function () {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});
/*-----------------------------------------*/
// const navbarToggler = document.querySelector('.navbar-toggler');
//         const closeIcon = document.getElementById('close-icon');
//         const togglerIcon = document.querySelector('.navbar-toggler-icon');
//         const navbarCollapse = document.getElementById('navbarSupportedContent');
//         navbarCollapse.addEventListener('show.bs.collapse', () => {
//             togglerIcon.classList.add('d-none');
//             closeIcon.classList.remove('d-none');
//         });
//         navbarCollapse.addEventListener('hide.bs.collapse', () => {
//             togglerIcon.classList.remove('d-none');
//             closeIcon.classList.add('d-none');
//         });
/*--------------nav active----------------------*/
const currentPage = window.location.pathname.split("/").pop();

const navLinks = document.querySelectorAll('#navLinks .nav-link');

navLinks.forEach(link => {
    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
        link.classList.add("active");
    } else {
        link.classList.remove("active");
    }
});
/*--------------nav active----------------------*/
/*---------------swiper---------------*/
 var swiper = new Swiper(".brand-slider", {
    loop: true,
    slidesPerView: 6,
    spaceBetween: 16,
    autoplay: {
      delay: 2000,
      disableOnInteraction: false,
    },
    breakpoints: {
      320: {
        slidesPerView: 2,
      },

      768: {
        slidesPerView: 3,
      },

      992: {
        slidesPerView: 6,
      }
    }
  });
/*---------------swiper---------------*/
/* ===========================
             wow 
       =========================== */
    function wowActivator() {
        wow = new WOW({
            offset: 0
        });
        wow.init();
    }
    wowActivator();


/*------------------------*/
/*-----------------start navscroll--------------------*/
const mainNavbar = document.getElementById("navgate");
window.addEventListener("scroll", () => {
  if (window.scrollY > 100) {

    mainNavbar.classList.add("mainNavbar");
  } else {

    mainNavbar.classList.remove("mainNavbar");
  }
});

/*--------verticle-----*/
/*--------------*/
// const mainImage = document.getElementById('mainImage');
// const thumbs = document.querySelectorAll('.gallery-thumb');

// thumbs.forEach(img => {
//     img.addEventListener('click', function () {
//       console.log('this.src')
//         mainImage.src = this.src;
//     });
// });
/*--------slider-------------*/
   const thumbs = new Swiper(".thumb-slider", {
    direction: "vertical",
    spaceBetween: 18,
    slidesPerView: 4,
    freeMode: true,
    watchSlidesProgress: true,

    breakpoints: {
      0: {
        direction: "vertical",
        slidesPerView: 3,
      },
      992: {
        direction: "vertical",
        slidesPerView: 4,
      }
    }
  });

  // Main slider
  const main = new Swiper(".main-slider", {
    spaceBetween: 10,
    effect: "fade",
    speed: 700,

    thumbs: {
      swiper: thumbs,
    },
  });


  //-----clips---------//
  var swiper = new Swiper(".mySwiper", {

    slidesPerView: 3,
    spaceBetween: 24,
    loop: true,

     autoplay: {
        delay: 2000,
        disableOnInteraction: false,
    },

    navigation: {
        nextEl: ".swiper1-next",
        prevEl: ".swiper1-prev",
    },

    breakpoints: {

        320: {
            slidesPerView: 1,
        },

        768: {
            slidesPerView: 2,
        },

        992: {
            slidesPerView: 3.25,
        }

    }

});


//-----clips---------//
  var swiper = new Swiper(".mySwiper-swiper", {

    slidesPerView: 3,
    spaceBetween: 24,
    loop: true,

    autoplay: {
        delay: 3500,
        disableOnInteraction: false,
    },
    navigation: {
        nextEl: ".swiper2-next",
        prevEl: ".swiper2-prev",
    },

    breakpoints: {

        320: {
            slidesPerView: 1,
        },

        768: {
            slidesPerView: 2,
        },

        992: {
            slidesPerView: 3.25,
        }

    }

});

//-----FILTTER------------//
document.addEventListener('DOMContentLoaded', () => {

    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterButtons.forEach(button => {

        button.addEventListener('click', () => {

            // active button
            filterButtons.forEach(btn => {
                btn.classList.remove('active');
            });

            button.classList.add('active');

            const target = button.dataset.target;

            galleryItems.forEach(item => {

                const category = item.dataset.category;

                // اظهار الكل
                if (target === 'all' || category === target) {

                    item.classList.remove('hide');

                    setTimeout(() => {
                        item.classList.add('show');
                    }, 10);

                } else {

                    item.classList.remove('show');
                    item.classList.add('hide');

                }

            });

        });

    });

});

//*-----------------active switch----------------*//
const buttons = document.querySelectorAll(".filter-btn");
const items = document.querySelectorAll(".card-item");

buttons.forEach(btn => {
    btn.addEventListener("click", (e) => {
        e.preventDefault();

        // remove active
        buttons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.getAttribute("data-filter");

        items.forEach(item => {
            const category = item.getAttribute("data-category");

            if (filter === "all" || filter === category) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }
        });
    });
});

/*---------count----------*/
window.addEventListener("DOMContentLoaded", () => {

  let target = 1245;
  let counter = document.querySelector(".visitorCount");

  if (!counter) return;

  let current = 0;

  let interval = setInterval(() => {
    current += Math.ceil(target / 100);

    if (current >= target) {
      current = target;
      clearInterval(interval);
    }

    counter.textContent = current.toLocaleString();
  }, 20);

});


/*---------noscroll--------*/
const navbarCollapse = document.getElementById('navbarSupportedContent');

navbarCollapse.addEventListener('show.bs.collapse', () => {
  document.body.classList.add('no-scroll');
});

navbarCollapse.addEventListener('hide.bs.collapse', () => {
  document.body.classList.remove('no-scroll');
});

 //-----Artist---------//
  var swiper = new Swiper(".mySwiper-art", {

    slidesPerView: 5,
    spaceBetween: 24,
    loop: true,

     autoplay: {
        delay: 1500,
        disableOnInteraction: false,
    },

     navigation: {
      prevEl: ".swiper3-prev",
        nextEl: ".swiper3-next",
        
    },

    breakpoints: {

        320: {
            slidesPerView: 2,
        },

        768: {
            slidesPerView: 3,
        },

        992: {
            slidesPerView: 5.25,
        }

    }

});

//----------search----------//
document.querySelectorAll(".search-form").forEach((form) => {

    const searchIcon = form.querySelector(".search-icon");
    const searchBox = form.querySelector(".search-box");
    const input = form.querySelector("input");

    // فتح البحث
    searchIcon.addEventListener("click", (e) => {
        e.stopPropagation();

        searchIcon.classList.add("d-none");
        searchBox.classList.remove("d-none");

        input.focus();
    });

    // قفل عند الضغط بره الفورم
    document.addEventListener("click", (e) => {
        if (!form.contains(e.target)) {
            searchBox.classList.add("d-none");
            searchIcon.classList.remove("d-none");
        }
    });

});
//----------video------------//



//-------------modal-social-------------//
  //>> Video Popup Start <<//
        $(".img-popup").magnificPopup({
            type: "image",
            gallery: {
                enabled: true,
            },
        });

        $('.video-popup').magnificPopup({
            type: 'iframe',
            callbacks: {}
        });

        $('.tiktok-popup').on('click', function(e) {
            e.preventDefault();
            const videoId = $(this).attr('href').split('/video/')[1]?.split('?')[0];
            $.magnificPopup.open({
                items: {
                    src: `<div style="width:340px; height:auto; margin:auto;">
                            <iframe src="https://www.tiktok.com/embed/v2/${videoId}"
                                width="340" height="750" frameborder="0"
                                allow="autoplay; encrypted-media" allowfullscreen>
                            </iframe>
                        </div>`,
                    type: 'inline'
                }
            });
        });
$('.snapchat-popup').on('click', function(e) {
    e.preventDefault();
    
    const snapUrl = $(this).attr('href');
    
    // Extract the Snap ID from URL
    const snapId = snapUrl.split('/spotlight/')[1]?.split('?')[0];
    const embedUrl = `https://www.snapchat.com/spotlight/${snapId}`;
    
    $('body').append(`
        <div id="snap-modal" style="
            position: fixed; top: 0; left: 0;
            width: 100%; height: 100%;
            background: rgba(0,0,0,0.85);
            z-index: 9999;
            display: flex; align-items: center; justify-content: center;
        ">
            <div style="position: relative; width: 340px;">
                <button id="close-snap" style="
                    position: absolute; top: -40px; right: 0;
                    background: none; border: none;
                    color: white; font-size: 28px; cursor: pointer;
                ">✕</button>

                <iframe 
                    src="${embedUrl}"
                    width="340" 
                    height="700"
                    style="border-radius: 16px; border: none;"
                    allow="autoplay; encrypted-media"
                    allowfullscreen>
                </iframe>
            </div>
        </div>
    `);

    $('#close-snap, #snap-modal').on('click', function(e) {
        if (e.target === this) $('#snap-modal').remove();
    });
    
    $('#close-snap').on('click', () => $('#snap-modal').remove());
});

//------------magnifisc-popup-------------//
 $('.gallery-wrapper').magnificPopup({
    delegate: 'a.img-popup',
    type: 'image',
    gallery: {
        enabled: true
    }
});