document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    const sucessMessage = document.getElementById('successMessage');

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }    
    //função pra mostrar o estado do campo//
    function setFieldState(field, errorElement, isValid) {
        const control = field.closest('.form-control');
        
        if (isValid) {
            control.classList.remove('error');
            control.classList.add('success');
        } else {
            control.classList.remove('success');
            control.classList.add('error');
        }
    }
    //validar campos//
    function validateField(field){
        const value = field.value.trim();
        const errorElement = field.nextElementSibling; //pegar o elemento imediatamente após o campo//

        if (field.type === 'email'){
            setFieldState(field, errorElement, value === "" ? false: isValidEmail(value));

        } else {
            setFieldState(field, errorElement, value !== "");        
        }
    }
    //validar automaticamente os campos assim que o user interage com eles//
    ['name', 'email', 'subject', 'message'].forEach(id => {
        const field = document.getElementById(id);
        field.addEventListener('blur', () => validateField(field)); //valida ao sair
        field.addEventListener('input', () => validateField(field)); //valida digitando
    });
    
        //validar formulario completo
        
        function validateForm() {
            let isValid = true;
            ['name', 'email', 'subject', 'message'].forEach(id => {
                const field = document.getElementById(id);
                validateField(field);
                if (!field.closest('.form-control').classList.contains('success')){
                    isValid = false;             
                 }
            });
            return isValid;
        }


        //submit-envio    
        form.addEventListener('submit', function(e) {
            e.preventDefault();

        if (validateForm()) {
            //simular envio
            const submitBtn = form.querySelector('button');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
            
            form.style.opacity = '0.7';

            form.style.pointerEvents = 'none';

            setTimeout(() => {
                form.reset()
                form.style.opacity = '1';
                form.style.pointerEvents = 'auto';
                submitBtn.innerHTML = originalText;

                // Mostrar mensagem de sucesso
                sucessMessage.classList.add('show');
                setTimeout(() => sucessMessage.classList.remove('show'), 4000);

                //resetar todas as classes após reset
                document.querySelectorAll('.form-control').forEach(control => {
                    control.classList.remove('success', 'error');
                });
            },1500);
        }
    })
});