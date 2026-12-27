export const THEME_STORAGE_KEY = "aster-theme";

/**
 * Put this in an inline `<script>` in the document head. It applies a saved
 * theme before the first paint, so dark-mode visitors never see a white flash.
 */
export const themeScript = `try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;
