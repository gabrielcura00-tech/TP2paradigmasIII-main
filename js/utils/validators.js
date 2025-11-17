// Utilidades de validación - Versión sin módulos ES6

window.Validators = {
    /**
     * Valida un email
     */
    validateEmail: function(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    },

    /**
     * Valida un número de teléfono
     */
    validatePhone: function(phone) {
        const phoneRegex = /^[\d\s\-\(\)]{10,}$/;
        return phoneRegex.test(phone.replace(/\s/g, ''));
    },

    /**
     * Valida que un campo no esté vacío
     */
    validateRequired: function(value) {
        return value !== null && value !== undefined && value.toString().trim() !== '';
    },

    /**
     * Valida longitud mínima
     */
    validateMinLength: function(value, minLength) {
        return value.toString().length >= minLength;
    },

    /**
     * Valida longitud máxima
     */
    validateMaxLength: function(value, maxLength) {
        return value.toString().length <= maxLength;
    },

    /**
     * Valida que sea un número
     */
    validateNumber: function(value) {
        return !isNaN(parseFloat(value)) && isFinite(value);
    },

    /**
     * Valida formato de nombre
     */
    validateName: function(name) {
        const nameRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s']{2,50}$/;
        return nameRegex.test(name.trim());
    },

    /**
     * Valida todo un formulario
     */
    validateForm: function(formData, rules) {
        const errors = {};
        
        for (const [field, rule] of Object.entries(rules)) {
            const value = formData[field];
            const fieldErrors = [];
            
            if (rule.required && !this.validateRequired(value)) {
                fieldErrors.push('Este campo es requerido');
            }
            
            if (value && rule.minLength && !this.validateMinLength(value, rule.minLength)) {
                fieldErrors.push(`Mínimo ${rule.minLength} caracteres`);
            }
            
            if (value && rule.maxLength && !this.validateMaxLength(value, rule.maxLength)) {
                fieldErrors.push(`Máximo ${rule.maxLength} caracteres`);
            }
            
            if (value && rule.email && !this.validateEmail(value)) {
                fieldErrors.push('Email inválido');
            }
            
            if (value && rule.phone && !this.validatePhone(value)) {
                fieldErrors.push('Teléfono inválido');
            }
            
            if (fieldErrors.length > 0) {
                errors[field] = fieldErrors;
            }
        }
        
        return {
            isValid: Object.keys(errors).length === 0,
            errors
        };
    }
};