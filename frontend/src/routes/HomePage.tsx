import { useEffect, useState } from "react"
import { useApi } from "../hooks/UseApi"

export  const HomePage = () => {
    const api = useApi()
    const [objTodosAcessorios, setObjTodosAcessorios] = useState()
    const [objTodosVeiculos, setObjTodosVeiculos] = useState<any[] | null>()
    const [nomeVeiculo, setNomeVeiculo] = useState("")
    const [anoFabricacao, setAnoFabricacao] = useState("")
    const [placa, setPlaca] = useState("")
    const [result, setResult] = useState("")
    
    

    async function pegarTodosAcessorios(){
        const acessorios = await api.pegarTodosAcessorios()
        if(acessorios){
            setObjTodosAcessorios(acessorios)
        }
        
        console.log(acessorios)
    }

    async function pegarTodosVeiculos()

    async function enviaDadosCriacaoVeiculo(nomeVeiculo:string, anoFabricacao:string, placaVeiculo:string ){
        const criarVeiculos = await api.criarVeiculo({modelo: nomeVeiculo, anoFabricacao: Number(anoFabricacao,), placa:placaVeiculo, acessorios: []})
        if(criarVeiculos){
            setResult("Não foi possivel criar o veiculo")
        }else{
           setResult("Veiculo criado com sucesso!") 
        }
        const pegaTodosVeiculos = await api.pegarTodosVeiculos()
       
        
    }

    useEffect(()=> {
        async function pegaVeiculos(): Promise<any>{
            const apiVeiculos = await api.pegarTodosVeiculos()
            if(apiVeiculos){
                setObjTodosVeiculos(apiVeiculos)
            }
        }
        pegaVeiculos()
        
    }, [result])

    return(
        <div className="flex flex-col h-full w-full justify-center items-center">
            <div>Criar Veiculo</div>
            <div>
                <div>
                    <p>Modelo</p>
                   <input type="text" value={nomeVeiculo}  onChange={(e) => setNomeVeiculo(e.target.value)} placeholder="Digite o nome do veiculo"/> 
                </div>
                <div>
                    <p>ano de Fabricação</p>
                   <input type="number" value={anoFabricacao}  onChange={(e) => setAnoFabricacao(e.target.value)} placeholder="Digite o ano de Fabricação"/> 
                </div>
                <div>
                    <p>placa</p>
                   <input type="text" value={placa} onChange={(e) => setPlaca(e.target.value)} placeholder="Digite a placa"/> 
                </div>
                <div>{result}</div>
                <button onClick={() => enviaDadosCriacaoVeiculo(nomeVeiculo,anoFabricacao,placa)}>Cadastrar</button>
                <div className="flex flex-row gap-[10px]">{objTodosVeiculos?.map(item => (
                    <div className="flex flex-row gap-[10px]" key={item._id}>
                        <p className="text-white">{item.modelo}</p>
                        <p className="text-white">{item.anoFabricacao}</p>
                        <p className="text-white">{item.placa}</p>
                    </div>
                ))}</div>
            </div>
            {}
        </div>
    )
}