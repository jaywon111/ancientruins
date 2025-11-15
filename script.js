document.addEventListener('DOMContentLoaded', function() {
            const torchlightOverlay = document.getElementById('torchlight-overlay');
            const customCursor = document.querySelector('.custom-cursor');
            const cursorFollower = document.querySelector('.cursor-follower');
            const leftEye = document.getElementById('left-eye');
            const rightEye = document.getElementById('right-eye');
            const torchSlider = document.getElementById('torch-brightness');
            const nextButton = document.getElementById('next-page');
            const prevButton = document.getElementById('prev-page');
            
            let currentPage = 1;
            const totalPages = 8;
            let torchBrightness = 5;
            let secretClickCount = 0;
            let mushroomCount = 0;
            
            // Mouse movement for torchlight and cursor
            document.addEventListener('mousemove', function(e) {
                // Update cursor position
                customCursor.style.left = e.clientX + 'px';
                customCursor.style.top = e.clientY + 'px';
                
                cursorFollower.style.left = e.clientX + 'px';
                cursorFollower.style.top = e.clientY + 'px';
                
                // Update torchlight position with brightness
                const brightness = torchBrightness / 10;
                const torchOpacity = 0.1 + (brightness * 0.3);
                torchlightOverlay.style.background = `radial-gradient(circle at ${e.clientX}px ${e.clientY}px, 
                    rgba(255, 220, 100, ${torchOpacity}) 0%, 
                    rgba(0, 0, 0, ${0.9 - (brightness * 0.2)}) 100%)`;
                
                // Dragon eyes follow cursor
                const dragonContainer = document.querySelector('.dragon-container');
                if (dragonContainer) {
                    const rect = dragonContainer.getBoundingClientRect();
                    const dragonCenterX = rect.left + rect.width / 2;
                    const dragonCenterY = rect.top + rect.height / 2;
                    
                    const angleX = (e.clientX - dragonCenterX) / 20;
                    const angleY = (e.clientY - dragonCenterY) / 20;
                    
                    leftEye.style.transform = `translate(${angleX}px, ${angleY}px)`;
                    rightEye.style.transform = `translate(${angleX}px, ${angleY}px)`;
                }
            });
            
            // Dragon blinking
            setInterval(() => {
                if (leftEye && rightEye) {
                    leftEye.classList.add('blinking-eye');
                    rightEye.classList.add('blinking-eye');
                    
                    setTimeout(() => {
                        leftEye.classList.remove('blinking-eye');
                        rightEye.classList.remove('blinking-eye');
                    }, 500);
                }
            }, Math.random() * 5000 + 3000);
            
            // Scroll animations
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        // Special behavior for the bat to start its animation
                        if (entry.target.id === 'bat-element') {
                            entry.target.classList.add('fly-in');
                        }
                    } else {
                        entry.target.classList.remove('visible');
                        if (entry.target.id === 'bat-element') {
                            entry.target.classList.remove('fly-in');
                        }
                    }
                });
            }, {
                threshold: 0.2
            });
            
            // Observe elements that need animations on scroll
            document.querySelectorAll('.fade-in, .slide-in-right, .slide-in-left, .fly-animation, .spider-animation').forEach(element => {
                observer.observe(element);
            });
            
            // Make cave elements more visible on hover
            const caveElements = document.querySelectorAll('.cave-element');
            caveElements.forEach(element => {
                element.addEventListener('mouseenter', () => {
                    element.style.opacity = '0.8';
                });
                
                element.addEventListener('mouseleave', () => {
                    element.style.opacity = '0.1';
                });
            });
            
            // Torch brightness control
            torchSlider.addEventListener('input', function() {
                torchBrightness = this.value;
            });
            
            // Page navigation
            nextButton.addEventListener('click', function() {
                if (currentPage < totalPages) {
                    currentPage++;
                    document.getElementById(`page-${currentPage}`).scrollIntoView({ behavior: 'smooth' });
                }
            });
            
            prevButton.addEventListener('click', function() {
                if (currentPage > 1) {
                    currentPage--;
                    document.getElementById(`page-${currentPage}`).scrollIntoView({ behavior: 'smooth' });
                }
            });
            
            // Keyboard navigation
            document.addEventListener('keydown', function(e) {
                if (e.key === 'ArrowRight' && currentPage < totalPages) {
                    currentPage++;
                    document.getElementById(`page-${currentPage}`).scrollIntoView({ behavior: 'smooth' });
                } else if (e.key === 'ArrowLeft' && currentPage > 1) {
                    currentPage--;
                    document.getElementById(`page-${currentPage}`).scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
        
        // Interactive element functions
        function revealSecret() {
            secretClickCount++;
            const messages = [
                "The ancient ones are watching...",
                "A faint whisper echoes: 'Beware the sleeping guardian'",
                "The ground trembles slightly beneath your feet",
                "Shadows seem to move with purpose around you",
                "A warm breath touches your neck - but you're alone",
                "The runes on the wall begin to glow faintly",
                "You hear the distant sound of beating wings",
                "A treasure chest materializes in the corner of your eye"
            ];
            
            const container = document.getElementById('secret-messages');
            const message = document.createElement('p');
            message.textContent = messages[(secretClickCount - 1) % messages.length];
            message.style.color = 'var(--accent)';
            message.style.fontWeight = 'bold';
            message.style.marginTop = '1rem';
            message.style.animation = 'fadeIn 1s forwards';
            
            // Clear previous messages after a few
            if (container.children.length > 2) {
                container.removeChild(container.firstChild);
            }
            
            container.appendChild(message);
            
            // Create some sparkles
            for (let i = 0; i < 5; i++) {
                createSparkle('#page-2');
            }
            
            // Special effect on 5th click
            if (secretClickCount % 5 === 0) {
                const specialEffect = document.createElement('div');
                specialEffect.innerHTML = '<i class="fas fa-gem" style="font-size: 3rem; color: var(--accent);"></i>';
                specialEffect.style.position = 'absolute';
                specialEffect.style.top = '50%';
                specialEffect.style.left = '50%';
                specialEffect.style.transform = 'translate(-50%, -50%)';
                specialEffect.style.animation = 'fadeIn 1s forwards, glow 1s infinite alternate';
                document.getElementById('page-2').appendChild(specialEffect);
                
                setTimeout(() => {
                    specialEffect.remove();
                }, 3000);
            }
        }
        
        function activateBats() {
            const container = document.getElementById('bat-colony-container');
            container.innerHTML = '<div class="bat-colony" id="bat-colony"></div>';
            
            for (let i = 0; i < 15; i++) {
                const bat = document.createElement('div');
                bat.className = 'colony-bat';
                bat.innerHTML = '<i class="fas fa-bat"></i>';
                bat.style.left = `${Math.random() * 100}%`;
                bat.style.top = `${Math.random() * 100}%`;
                bat.style.animationDelay = `${i * 0.3}s`;
                bat.style.color = i % 2 === 0 ? '#ccc' : '#999';
                document.getElementById('bat-colony').appendChild(bat);
            }
            
            // Add sound effect text
            const soundEffect = document.createElement('p');
            soundEffect.textContent = 'The cave fills with the sound of fluttering wings...';
            soundEffect.style.color = 'var(--accent)';
            soundEffect.style.marginTop = '1rem';
            soundEffect.style.fontStyle = 'italic';
            container.appendChild(soundEffect);
        }
        
        function createWeb() {
            const container = document.getElementById('web-container');
            container.innerHTML = '';
            
            // Create web
            const web = document.createElement('div');
            web.className = 'spider-web';
            container.appendChild(web);
            
            // Add multiple spiders
            for (let i = 0; i < 5; i++) {
                setTimeout(() => {
                    const spider = document.createElement('div');
                    spider.innerHTML = '<i class="fas fa-spider" style="font-size: 2rem;"></i>';
                    spider.style.position = 'absolute';
                    spider.style.top = `${20 + (i * 15)}%`;
                    spider.style.right = `${15 + (i * 5)}%`;
                    spider.style.animation = 'dropAndWiggle 3s forwards';
                    spider.style.animationDelay = `${i * 0.5}s`;
                    spider.style.zIndex = '15';
                    container.appendChild(spider);
                }, i * 500);
            }
            
            // Add description
            const description = document.createElement('p');
            description.textContent = 'A massive spider web materializes with multiple spiders descending!';
            description.style.color = 'var(--accent)';
            description.style.marginTop = '1rem';
            description.style.fontWeight = 'bold';
            container.appendChild(description);
        }
        
        function growMushrooms() {
            mushroomCount++;
            const garden = document.getElementById('mushroom-garden');
            if (!garden.classList.contains('mushroom-garden')) {
                garden.className = 'mushroom-garden';
            }
            
            for (let i = 0; i < 3; i++) {
                const mushroom = document.createElement('div');
                mushroom.className = 'growing-mushroom glowing-element';
                mushroom.innerHTML = '<i class="fas fa-mushroom"></i>';
                mushroom.style.left = `${10 + (mushroomCount * 5 + i * 20) % 80}%`;
                mushroom.style.fontSize = `${1 + Math.random()}rem`;
                mushroom.style.color = `hsl(${Math.random() * 360}, 70%, 70%)`;
                mushroom.style.animationDelay = `${i * 0.3}s`;
                garden.appendChild(mushroom);
            }
            
            // Add counter
            const counter = document.createElement('p');
            counter.textContent = `Mushrooms grown: ${mushroomCount * 3}`;
            counter.style.color = 'var(--accent)';
            counter.style.marginTop = '1rem';
            counter.style.fontSize = '0.9rem';
            
            // Remove previous counter
            const oldCounter = garden.querySelector('p');
            if (oldCounter) {
                oldCounter.remove();
            }
            
            garden.appendChild(counter);
        }
        
        function glowRunes() {
            const runes = document.querySelectorAll('.cave-element.runes');
            runes.forEach(rune => {
                rune.classList.add('rune-glow');
                
                // Add floating ancient symbols
                for (let i = 0; i < 5; i++) {
                    setTimeout(() => {
                        const symbol = document.createElement('div');
                        symbol.innerHTML = '<i class="fas fa-star-of-life" style="color: var(--accent);"></i>';
                        symbol.style.position = 'absolute';
                        symbol.style.top = `${30 + i * 10}%`;
                        symbol.style.left = `${40 + i * 5}%`;
                        symbol.style.fontSize = '2rem';
                        symbol.style.animation = 'fadeIn 1s forwards, glow 2s infinite alternate';
                        symbol.style.zIndex = '15';
                        document.getElementById('page-6').appendChild(symbol);
                        
                        setTimeout(() => {
                            symbol.remove();
                        }, 3000);
                    }, i * 300);
                }
            });
            
            // Add message
            const message = document.createElement('p');
            message.innerHTML = 'The ancient runes glow with powerful magic! <i class="fas fa-magic"></i>';
            message.style.color = 'var(--accent)';
            message.style.marginTop = '1rem';
            message.style.fontWeight = 'bold';
            
            const button = document.querySelector('#page-6 .fire-button');
            button.parentNode.appendChild(message);
            
            setTimeout(() => {
                runes.forEach(rune => {
                    rune.classList.remove('rune-glow');
                });
            }, 5000);
        }
        
        function pulseCrystals() {
            const crystals = document.querySelectorAll('.crystal');
            crystals.forEach(crystal => {
                crystal.style.animation = 'crystalGlow 0.5s infinite alternate';
                setTimeout(() => {
                    crystal.style.animation = 'crystalGlow 4s infinite alternate';
                }, 2000);
            });
            
            // Add visual feedback
            const feedback = document.createElement('p');
            feedback.textContent = 'The crystals pulse with intense energy!';
            feedback.style.color = 'var(--accent)';
            feedback.style.marginTop = '1rem';
            feedback.style.fontWeight = 'bold';
            
            const button = document.querySelector('#page-7 .fire-button');
            button.parentNode.appendChild(feedback);
            
            setTimeout(() => {
                feedback.remove();
            }, 3000);
        }
        
        function createWaterfall() {
            const container = document.getElementById('waterfall-container');
            container.innerHTML = '';
            
            const waterfall = document.createElement('div');
            waterfall.className = 'waterfall';
            container.appendChild(waterfall);
            
            // Add mist effect
            const mist = document.createElement('div');
            mist.style.position = 'absolute';
            mist.style.top = '0';
            mist.style.left = '25%';
            mist.style.width = '150px';
            mist.style.height = '100%';
            mist.style.background = 'radial-gradient(ellipse at center, rgba(255,255,255,0.3) 0%, transparent 70%)';
            mist.style.animation = 'fadeIn 2s forwards';
            mist.style.zIndex = '11';
            container.appendChild(mist);
            
            // Add sound effect text
            const sound = document.createElement('p');
            sound.textContent = 'The roaring sound of a waterfall fills the cavern!';
            sound.style.position = 'absolute';
            sound.style.bottom = '20%';
            sound.style.left = '50%';
            sound.style.transform = 'translateX(-50%)';
            sound.style.color = 'var(--accent)';
            sound.style.fontWeight = 'bold';
            sound.style.fontSize = '1.2rem';
            sound.style.textShadow = '0 0 10px rgba(0, 0, 0, 0.8)';
            sound.style.zIndex = '20';
            container.appendChild(sound);
        }
        
        function rippleEffect() {
            const ripple = document.createElement('div');
            ripple.style.position = 'absolute';
            ripple.style.top = '50%';
            ripple.style.left = '50%';
            ripple.style.transform = 'translate(-50%, -50%)';
            ripple.style.width = '100px';
            ripple.style.height = '100px';
            ripple.style.border = '2px solid #00bfff';
            ripple.style.borderRadius = '50%';
            ripple.style.animation = 'ripple 2s forwards';
            document.getElementById('page-8').appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 2000);
        }
        
        function createSparkle(section) {
            const sparkle = document.createElement('div');
            sparkle.innerHTML = '<i class="fas fa-sparkle" style="color: var(--accent);"></i>';
            sparkle.style.position = 'absolute';
            sparkle.style.top = `${Math.random() * 80 + 10}%`;
            sparkle.style.left = `${Math.random() * 80 + 10}%`;
            sparkle.style.animation = 'fadeIn 1s forwards, glow 1s infinite alternate';
            document.querySelector(section).appendChild(sparkle);
            
            setTimeout(() => {
                sparkle.remove();
            }, 3000);
        }
        
        // Add the ripple animation
        const style = document.createElement('style');
        style.innerHTML = `
            @keyframes ripple {
                0% { transform: translate(-50%, -50%) scale(0); opacity: 1; }
                100% { transform: translate(-50%, -50%) scale(4); opacity: 0; }
            }
            @keyframes fadeIn {
                0% { opacity: 0; }
                100% { opacity: 1; }
            }
        `;
        document.head.appendChild(style);