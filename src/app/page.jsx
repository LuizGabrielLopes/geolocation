"use client";
import { useState, useRef } from "react";

// Componente principal de exemplo de Drag & Drop e upload
export default function DragDropExample() {
    // Estado para lista que pode ser reorganizada
    const [list, setList] = useState(["A", "B", "C"]);
    // Estado para itens que podem ser arrastados para a área de drop
    const [items, setItems] = useState(["Item 1", "Item 2", "Item 3"]);
    // Estado para itens que já foram soltos na área de drop
    const [dropped, setDropped] = useState([]);
    // Estado para arquivos selecionados no upload
    const [files, setFiles] = useState([]);
    // Índice do item sendo arrastado na lista de reorganização
    const [dragIdx, setDragIdx] = useState(null);
    // Referência para o input de arquivos
    const fileInput = useRef(null);

    // Função para reorganizar a lista ao arrastar e soltar
    const reorder = (e, idx) => {
        e.preventDefault();
        // Se não houver item sendo arrastado ou se for o mesmo índice, não faz nada
        if (dragIdx === null || dragIdx === idx) return;
        // Cria uma cópia da lista e move o item arrastado para o novo índice
        const copy = [...list];
        copy.splice(idx, 0, copy.splice(dragIdx, 1)[0]);
        setList(copy);
        setDragIdx(idx);
    };

    // Função para tratar o drop de itens na área de drop
    const drop = (e) => {
        e.preventDefault();
        // Recupera o dado do item arrastado
        const item = e.dataTransfer.getData("text");
        if (item) {
            // Adiciona o item à lista de drop e remove dos itens disponíveis
            setDropped([...dropped, item]);
            setItems(items.filter((i) => i !== item));
        }
    };

    return (
        <div className="flex gap-8 p-8">
            {/* Seção de reorganização da lista */}
            <div>
                <h3>Reorganizar</h3>
                {list.map((item, i) => (
                    <div
                        key={item}
                        draggable
                        onDragStart={() => setDragIdx(i)} // Inicia o drag
                        onDragOver={(e) => reorder(e, i)} // Reorganiza ao passar por cima
                        onDragEnd={() => setDragIdx(null)} // Finaliza o drag
                        className="p-4 my-2 bg-purple-600 text-white">
                        {item}
                    </div>
                ))}
            </div>

            {/* Seção de drag & drop de itens */}
            <div>
                <h3>Drag & Drop</h3>
                {items.map((item) => (
                    <div
                        key={item}
                        draggable
                        onDragStart={(e) => e.dataTransfer.setData("text", item)} // Define o dado do drag
                        className="p-4 my-2 bg-blue-600 text-white">
                        {item}
                    </div>
                ))}
                <div
                    onDragOver={(e) => e.preventDefault()} // Permite o drop
                    onDrop={drop} // Trata o drop
                    className="min-h-24 border-2 border-dashed border-gray-300 p-4 mt-4">
                    Solte aqui
                    {/* Mostra os itens que foram soltos */}
                    {dropped.map((item, i) => (
                        <div key={i} className="p-2 bg-gray-200 mt-2">
                            {item}
                        </div>
                    ))}
                </div>
            </div>

            {/* Seção de upload de arquivos */}
            <div>
                <h3>Upload</h3>
                {/* Input de arquivos oculto */}
                <input
                    ref={fileInput}
                    type="file"
                    multiple
                    className="hidden"
                    onChange={(e) => setFiles([...files, ...Array.from(e.target.files)])} // Adiciona arquivos ao estado
                />
                {/* Botão para abrir o seletor de arquivos */}
                <button
                    onClick={() => fileInput.current.click()}
                    className="p-3 bg-green-600 text-white border-0 w-full">
                    Escolher Arquivos
                </button>
                {/* Lista de arquivos selecionados */}
                {files.map((f, i) => (
                    <div key={i} className="p-2 bg-yellow-100 mt-2 flex justify-between">
                        {f.name}
                        {/* Botão para remover arquivo da lista */}
                        <button
                            onClick={() => setFiles(files.filter((_, idx) => idx !== i))}
                            className="bg-transparent border-0">
                            ×
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}