import axios from "axios"

export const useApi = () => ({
    /*---------------acessorios-------------------*/
     criarAcessorio: async (nome:string) => {
        try {
            const api = await axios.post("http://localhost:3000/acessorios", {nome})
            return api.data
        } catch (error) {
            console.log(error)
        }
     },

    pegarTodosAcessorios: async () => {
        try {
             const api = await axios.get("http://localhost:3000/acessorios")
             
             return api.data 
        } catch (error) {
            console.log(error)
        }
    
    },

     pegarUnicoAcessorioPorId:async(idAcessorio:string) =>{
        try {
            const api = await axios.get(`http://localhost:3000/acessorios/${idAcessorio}`)
            return api.data
        } catch (error) {
            console.log(error)
        }
     },

     atualizaAcessorio:async(objAcessorio:object) => {
        try {
            const api = await axios.patch("http://localhost:3000/acessorios", objAcessorio)
            return api.data
        } catch (error) {
            console.log(error)
        }
     },

     deletaAcessorio:async(objAcessorio:object) => {
        try {
            const api = await axios.delete("http://localhost:3000/acessorios", objAcessorio)
            return api.data
        } catch (error) {
           console.log(error)  
        }
     },
     /*---------------veiculos-------------------*/

     criarVeiculo: async (objVeiculo:object) => {
        try {
            const api = await axios.post("http://localhost:3000/veiculos", objVeiculo)
            return api.data
        } catch (error) {
            console.log(error)
        }
     },

     pegarTodosVeiculos: async () => {
        try {
            const api = await axios.get("http://localhost:3000/veiculos")
            return api.data
        } catch (error) {
            console.log(error)
        }
     },

     pegarUnicoVeiculoPorId: async (idVeiculo: string) => {
        try {
            const api = await axios.get(`http://localhost:3000/veiculos/${idVeiculo}`)
            return api.data
        } catch (error) {
            console.log(error)
        }
        
     },

     atualizarVeiculo: async (objVeiculo:object) => {
        try {
            const api = await axios.patch("http://localhost:3000/veiculos", objVeiculo)
            return api.data
        } catch (error) {
            console.log(error)
        }
     },

     deletaVeiculo: async (objVeiculo:object) => {
        try {
            const api = await axios.delete("http://localhost:3000/veiculos", objVeiculo)
            return api.data
        } catch (error) {
            console.log(error)
        }
     },

     addacessorio:async(objAcessorio:object) =>{
        try {
            const api = await axios.patch("http://localhost:3000/veiculos/add", objAcessorio)
            return api.data
        } catch (error) {
            console.log(error)
        }
     },

     removeAcessorio:async(objAcessorio:object) =>{
       try {
            const api = await axios.patch("http://localhost:3000/veiculos/delete",objAcessorio)
            return api.data
       } catch (error) {
            console.log(error)
       } 
     }
})