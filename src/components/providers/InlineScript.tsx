"use client";

/**
 * Script en línea que se ejecuta antes del primer pintado (p. ej. para aplicar el tema guardado).
 * En el cliente se marca como text/plain para que React no lo vuelva a ejecutar ni avise.
 */
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t;}catch(e){}`;
