// Simple cart functionality
        document.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', function() {
                const bookTitle = this.parentElement.parentElement.querySelector('h3').textContent;
                alert(`Please "${bookTitle}" Wait Few Days!`);
            });
        });
        
        // Cart button functionality
        document.querySelector('.cart-btn').addEventListener('click', function() {
            alert('Your cart is empty. Start adding some books!');
        });

        // FAQ Accordion functionality
        const accordionItems = document.querySelectorAll('.accordion-item');
        
        accordionItems.forEach(item => {
            const header = item.querySelector('.accordion-header');
            
            header.addEventListener('click', () => {
                // Close all other items
                accordionItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                    }
                });
                
                // Toggle current item
                item.classList.toggle('active');
            });
        });

        // Countdown timer (simplified version)
        function updateCountdown() {
            // This is a static countdown for demonstration
            // In a real application, you would calculate the time difference
            const days = document.querySelector('.countdown-number:nth-child(1)');
            const hours = document.querySelector('.countdown-number:nth-child(2)');
            const minutes = document.querySelector('.countdown-number:nth-child(3)');
            const seconds = document.querySelector('.countdown-number:nth-child(4)');
            
            // Simulate countdown
            let sec = parseInt(seconds.textContent);
            if (sec > 0) {
                seconds.textContent = (sec - 1).toString().padStart(2, '0');
            } else {
                seconds.textContent = '59';
                let min = parseInt(minutes.textContent);
                if (min > 0) {
                    minutes.textContent = (min - 1).toString().padStart(2, '0');
                } else {
                    minutes.textContent = '59';
                    let hr = parseInt(hours.textContent);
                    if (hr > 0) {
                        hours.textContent = (hr - 1).toString().padStart(2, '0');
                    } else {
                        hours.textContent = '23';
                        let d = parseInt(days.textContent);
                        if (d > 0) {
                            days.textContent = (d - 1).toString().padStart(2, '0');
                        }
                    }
                }
            }
        }
        
        // Update countdown every second
        setInterval(updateCountdown, 1000);

        // Menubar  
        var menu = document.getElementById('navmenu');
        var nav = document.getElementById('menu');
       
        menu.onclick = () =>{
        menu.classList.toggle('fa-xmark');
        nav.classList.toggle('menu');
        };