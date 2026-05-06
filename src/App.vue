<template>
  <div id="app">
    <header class="app-header">
      <h1 class="app-title">
        <router-link to="/">Pokédex</router-link>
      </h1>
    </header>
    <main class="app-main">
      <router-view />
    </main>
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html, body {
  height: 100%;
  width: 100%;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Helvetica Neue', sans-serif;
  background: linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 100%);
  color: #333;
}

#app {
  height: 100vh;
  width: 100%;
  display: flex;
  flex-direction: column;
}

.app-header {
  background: linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%);
  color: white;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
  flex-shrink: 0;
}

.app-title {
  text-align: center;
  font-size: 28px;
  font-weight: 700;
  letter-spacing: 1px;
  margin: 0;
}

.app-title a {
  color: white;
  text-decoration: none;
  transition: opacity 0.2s;
}

.app-title a:hover {
  opacity: 0.9;
}

.app-main {
  flex: 1;
  width: 100%;
  overflow-y: auto;
  background: linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 100%);
}

/* Scrollbar personalizado */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
}

::-webkit-scrollbar-thumb {
  background: #ff6b6b;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #ee5a6f;
}

/* Media queries */
@media (max-width: 600px) {
  .app-header {
    padding: 16px;
  }

  .app-title {
    font-size: 24px;
  }
}
</style>
