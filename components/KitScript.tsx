"use client";

import { useEffect } from "react";

export default function KitScript() {
  useEffect(() => {
    // Crear el elemento script
    const script = document.createElement("script");
    script.src = "https://ignacio-godoy.kit.com/ffb902ea83/index.js";
    script.async = true;
    script.setAttribute("data-uid", "ffb902ea83");
    
    // Función para mover el formulario a los contenedores específicos
    const moveFormToContainers = () => {
      // Esperar a que Kit cree el formulario
      setTimeout(() => {
        // Buscar el formulario generado por Kit
        const kitForm = document.querySelector('form[data-kit-form]') || 
                      document.querySelector('.kit-form') ||
                      document.querySelector('form[data-uid="ffb902ea83"]');
        
        if (kitForm) {
          // Crear un clon para el segundo contenedor
          const kitFormClone = kitForm.cloneNode(true);
          
          // Obtener los contenedores destino
          const container1 = document.getElementById('kit-form-container');
          const container2 = document.getElementById('kit-form-container-2');
          
          // Insertar el formulario original en el primer contenedor
          if (container1 && kitForm.parentNode) {
            container1.appendChild(kitForm);
          }
          
          // Insertar el clon en el segundo contenedor
          if (container2) {
            container2.appendChild(kitFormClone);
          }
        } else {
          console.error("No se encontró el formulario de Kit");
        }
      }, 1500); // Esperar 1.5 segundos para que Kit genere el formulario
    };
    
    // Ejecutar el script y luego mover el formulario
    script.onload = moveFormToContainers;
    
    // Añadir el script al documento
    document.body.appendChild(script);
    
    // Limpieza
    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);
  
  return null;
}