const faqs = document.querySelectorAll('.faqs .faq')



    
faqs.forEach(faq => {
    let faqtext = faq.querySelector('.main-text')
    let faqtextheight = faqtext.offsetHeight
    faqtext.style.height = 0
    window.addEventListener('resize', () => {
    setTimeout(()=>{
         for (let i = 0; i < faqs.length; i++){
                faqs[i].classList.remove('active')
                faqs[i].querySelector('.main-text').style.height = 0
        } 
        faqtext.style.height = 'unset'
        faqtextheight = faqtext.offsetHeight
        faqtext.style.height = 0
    }, 500)
    });
   
    
    faq.addEventListener('click',()=>{
        console.log();
        
        if(faq.classList.contains('active')){
            faq.classList.remove('active') 
            faqtext.style.height = 0
        }else{
            for (let i = 0; i < faqs.length; i++){
                    faqs[i].classList.remove('active')
                    faqs[i].querySelector('.main-text').style.height = 0
            } 
            faq.classList.add('active')
            faqtext.style.height = `${faqtextheight}px`
        }
    })
});