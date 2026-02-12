const app = Vue.createApp({
  data() {
    return {
      personajes: [],
      personajesFiltrados: [],
      seleccionarCategoria: 'Todos'
    }
  },

  created() {
    this.cargarPersonajes()
  },

  methods: {
    cargarPersonajes() {
      axios
        .get('https://hp-api.onrender.com/api/characters/house/gryffindor')
        .then(respuesta => {
          this.personajes = respuesta.data
          this.personajesFiltrados = this.personajes
        })
        .catch(error => {
          console.error('Error al cargar API:', error)
        })
    },

    filtrarPorCategoria(categoria) {
      this.seleccionarCategoria = categoria

      if (categoria === 'Todos') {
        this.personajesFiltrados = this.personajes
      } else {
        this.personajesFiltrados = this.personajes.filter(
          p => p.house === categoria
        )
      }
    }
  }
})

app.mount('#contenedor')
