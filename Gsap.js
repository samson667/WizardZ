// <---------------------------normnal js with gsap--------------------------->

let menu_open = document.querySelector('#menu_btn')
let menulist = document.querySelector('.menulist')
let menu_btn = document.querySelector('#menu_btn')
let menu_h4 = document.querySelectorAll('.menulist h4')
let modal = document.querySelector('.modal')
let nav = document.querySelector('nav')
let service = document.querySelector('.services h3')

// <-------------------------menu open close-------------------->
function menu_opn_clos () {
  let tl_menu = gsap.timeline({
    paused: true,

    onReverseComplete: function () {
      tl_menu.progress(0).pause()
    }
  })

  let modal_gsp = gsap.from(modal, {
    backdropFilter: 0,
    duration: 0.7,
    opacity: 0,
    onReverseComplete: function () {
      modal.style.display = 'none'
    }
  })

  gsap
  tl_menu.to(menulist, {
    x: '-0.2',
    duration: 0.4,
    opacity: 1
  })
  tl_menu.to(
    menu_h4,
    {
      x: 0,
      stagger: 0.2,
      opacity: 1
    },
    '-=0.2'
  )

  modal_gsp.pause()

  menu_open.addEventListener('click', function () {
    modal.style.pointerEvents = 'auto'
    modal_gsp.play()

    tl_menu.play()
    modal.style.display = 'block'
  })

  modal.addEventListener('click', function () {
    modal.style.pointerEvents = 'none'
    modal_gsp.reverse().seek(0.97)

    tl_menu.reverse().seek(0.97)
  })
}
menu_opn_clos()

// <-------------------------Scroll nav hide-------------------->
ScrollTrigger.create({
  start: 'top top',
  end: 'max',
  onUpdate: function (details) {
    if (details.direction === 1) {
      gsap.to(nav, {
        y: '-100%',
        duration: 0.7
      })
    } else if (details.direction === -1) {
      gsap.to(nav, {
        y: '1%',
        duration: 0.65
      })
    }
  }
})

// -------------------------------btn hover--------------------------------->

function btn_hover_text_up () {
  const btn = document.querySelector('.btn')
  const textWrapper = btn.querySelector('.text-wrapper')
  // -----------Computer er jonno -------------------------------
  btn.addEventListener('mouseenter', () => {
    gsap.to(textWrapper, {
      y: '-50%',
      duration: 0.55,
      ease: 'power2.out'
    })
  })

  btn.addEventListener('mouseleave', () => {
    gsap.to(textWrapper, {
      y: '0%',
      duration: 0.55,
      ease: 'power2.out'
    })
  })
  //---------------Mobiler jonno-------------------------------
  btn.addEventListener('touchstart', () => {
    gsap.to(textWrapper, {
      y: '-50%',
      duration: 0.55,
      ease: 'power2.out'
    })
  })

  btn.addEventListener('touchend', () => {
    gsap.to(textWrapper, {
      y: '0%',
      duration: 0.55,
      ease: 'power2.out'
    })
  })
}
btn_hover_text_up()

// <------------------------start pages animation--------------------->
function page1_animation () {
  let page1_tl = gsap.timeline()

  page1_tl.from('nav h1', {
    y: -30,
    duration: 1,
    delay: 0.6,
    opacity: 0,
    ease: 'power4.out'
  })

  // 🔥 only desktop animation
  if (window.innerWidth > 768) {
    page1_tl.from(
      'nav h4, nav button',
      {
        y: -30,
        duration: 1,
        opacity: 0,
        stagger: 0.11,
        ease: 'power4.out'
      },
      '-=0.63'
    )
  } else {
    // 🔥 mobile a khali menu icon animate hobe
    page1_tl.from(
      '.part3 i',
      {
        y: -30,
        duration: 1,
        opacity: 0,
        scale: 0.6,
        ease: 'power4.out'
      },
      '-=0.63'
    )
  }

  page1_tl.from(
    '.centerPart1 p',
    {
      opacity: 0,
      x: -40,
      duration: 0.7
    },
    '-=1.3'
  )

  page1_tl.from(
    '.btn',
    {
      opacity: 0,
      x: -40,
      duration: 0.7,
      filter: 'blur(2px)'
    },
    '-=1'
  )
  page1_tl.from(
    '.centerPart2',
    {
      opacity: 0,
      // y:20,
      duration: 0.5,
      scale: 0.89
    },
    '-=1'
  )
  page1_tl.from(
    '.logoWrap',
    {
      opacity: 0,
      duration: 1
      // y: 40
    },
    '-=1'
  )

  // ----------------------brand_logo_move------------------------------------
  function brand_logo_move () {
    const totalWidth = document.querySelector('.sectionBottom').offsetWidth

    const forward = gsap.fromTo(
      '.sectionBottom',
      { x: 0 },
      {
        x: -totalWidth,
        duration: 12,
        ease: 'none',
        repeat: -1,
        paused: true
      }
    )

    const backward = gsap.fromTo(
      '.sectionBottom',
      { x: -totalWidth },
      {
        x: 0,
        duration: 12,
        ease: 'none',
        repeat: -1,
        paused: true
      }
    )

    // ✅ শুরুতে right দিকে চলবে
    backward.play()
    let current = 'backward'

    ScrollTrigger.create({
      onUpdate: evt => {
        if (evt.direction === 1 && current !== 'forward') {
          // নিচে scroll → left
          const progress = 1 - backward.progress()
          backward.pause()
          forward.progress(progress).play()
          current = 'forward'

          gsap.to('.sectionBottom i', { rotate: 180 })
        } else if (evt.direction === -1 && current !== 'backward') {
          // উপরে scroll → right
          const progress = 1 - forward.progress()
          forward.pause()
          backward.progress(progress).play()
          current = 'backward'

          gsap.to('.sectionBottom i', { rotate: 360 })
        }
      }
    })
  }
  brand_logo_move()
}
page1_animation()

// -------------------------------------page2----------------------------->
function page2_animation () {
  let texts = 'Services'
  let char = texts.split('')
  char.forEach(oneChar => {
    service.innerHTML += `<span>${oneChar}</span>`
  })

  let page2_top = gsap.timeline({
    scrollTrigger: {
      trigger: '.section2',
      // markers: true,
      start: '-10% 58%',
      end: '+=30%'
    }
  })
  page2_top.from('.services h3 ', {
    delay: 0.1,
    x: -50,
    opacity: 0,
    duration: 0.3
  })
  page2_top.from('.services h3 span', {
    duration: 0.5,
    stagger: 0.12,
    y: 50,
    opacity: 0,
    ease: 'back.out(2)'
  })

  page2_top.to(
    '#span1',
    {
      backgroundPosition: '0% 0',
      duration: 1.3,
      ease: 'power2.out'
    },
    '-=1.1'
  )

  page2_top.to(
    '#span2',
    {
      backgroundPosition: '100% 0',
      duration: 1.3,
      ease: 'power2.out'
    },
    '-=1'
  )

  let page2_bottom = gsap.timeline({
    scrollTrigger: {
      trigger: '.section2 .container',
      start: '-10% 58%',
      end: '+=30%',
      scrub: 1,
      // markers:true,
      start: '-10% 58%',
      end: '90% 58%'
    }
  })

  page2_bottom.from(
    '.elemen.left.div1',
    {
      x: -100,
      opacity: 0,
      duration: 1.3
    },
    'animate1'
  )
  page2_bottom.from(
    '.elemen.black.right.div2',
    {
      x: 100,
      opacity: 0,
      duration: 1.3
    },
    'animate1'
  )
  page2_bottom.from(
    '.elemen.black.left.div3',
    {
      x: -100,
      opacity: 0,
      duration: 2
    },
    'animate2'
  )
  page2_bottom.from(
    '.elemen.right.div4',
    {
      x: 100,
      opacity: 0,
      duration: 2
    },
    'animate2'
  )
}
page2_animation() 

// ------------------------------------footer------------------------------->