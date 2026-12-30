export function caseStudy(){
    const buttons = document.querySelectorAll('.project-list-btn');
    if(!buttons.length){
        return;
    }

    buttons.forEach((button) => {                                                                                    
        button.addEventListener('click', () => {                                                                     
            const isOpen = button.getAttribute('aria-expanded') === 'true';  

                buttons.forEach((otherButton) => {                                                                       
                    otherButton.setAttribute('aria-expanded', 'false');                                                  
                });                                                                                                      

                button.setAttribute('aria-expanded', String(!isOpen));                                                   
            });                                                                                                          
        });
}