import React, { useState, useRef } from 'react';
import { useResumeStore } from '../store/useResumeStore';
import { optimizeEntireResume } from '../services/gemini';
import { Sparkles, Loader2, Save, RotateCcw, ChevronUp, ChevronDown, Plus, Trash2, Download, Upload } from 'lucide-react';

export const ResumeEditor = () => {
  const { data, updatePersonalInfo, updateSummary, updateExperience, addExperience, deleteExperience, moveExperience, updateProject, addProject, deleteProject, moveProject, updateData, resetToDefault } = useResumeStore();
  const [isOptimizing, setIsOptimizing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleExportJSON = () => {
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'curriculo.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJSON = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const json = JSON.parse(e.target?.result as string);
        updateData(json);
        alert('Currículo importado com sucesso!');
      } catch (error) {
        alert('Erro ao importar JSON. Verifique o formato do arquivo.');
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  const handleOptimizeAll = async () => {
    setIsOptimizing(true);
    try {
      const optimizedData = await optimizeEntireResume(data);
      updateData(optimizedData);
    } catch (error) {
      console.log("Erro ao otimizar o currículo:", error);
      alert("Erro ao otimizar o currículo. Verifique o console.");
    } finally {
      setIsOptimizing(false);
    }
  };

  return (
    <div className="h-full overflow-y-auto p-6 bg-gray-50 border-r border-gray-200">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800">Editor de Currículo</h2>
        <div className="flex gap-2">
          <button 
            onClick={handleOptimizeAll}
            disabled={isOptimizing}
            className="flex items-center gap-2 px-3 py-1.5 text-sm bg-indigo-600 hover:bg-indigo-700 text-white rounded-md transition-colors disabled:opacity-50"
            title="Otimizar todo o currículo com IA"
          >
            {isOptimizing ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
            Otimizar com IA
          </button>
          <button
            onClick={handleExportJSON}
            className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-md transition-colors"
            title="Exportar JSON"
          >
            <Download size={16} />
            Exportar
          </button>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-2 px-3 py-1.5 text-sm bg-green-100 hover:bg-green-200 text-green-700 rounded-md transition-colors"
            title="Importar JSON"
          >
            <Upload size={16} />
            Importar
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImportJSON}
            accept=".json"
            className="hidden"
          />
          <button
            onClick={resetToDefault}
            className="flex items-center gap-2 px-3 py-1.5 text-sm bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-md transition-colors"
            title="Restaurar exemplo"
          >
            <RotateCcw size={16} />
            Restaurar
          </button>
        </div>
      </div>

      {/* Personal Info */}
      <section className="mb-8 bg-white p-5 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">Informações Pessoais</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-500 uppercase mb-1">Nome Completo</label>
            <input 
              type="text" 
              value={data.personalInfo.name} 
              onChange={(e) => updatePersonalInfo({ name: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 uppercase mb-1">Título Profissional</label>
            <input 
              type="text" 
              value={data.personalInfo.title} 
              onChange={(e) => updatePersonalInfo({ title: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 uppercase mb-1">Localização</label>
            <input 
              type="text" 
              value={data.personalInfo.location} 
              onChange={(e) => updatePersonalInfo({ location: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 uppercase mb-1">E-mail</label>
            <input 
              type="email" 
              value={data.personalInfo.email} 
              onChange={(e) => updatePersonalInfo({ email: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 uppercase mb-1">LinkedIn URL</label>
            <input 
              type="url" 
              value={data.personalInfo.linkedin} 
              onChange={(e) => updatePersonalInfo({ linkedin: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 uppercase mb-1">GitHub URL</label>
            <input 
              type="url" 
              value={data.personalInfo.github} 
              onChange={(e) => updatePersonalInfo({ github: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>
        </div>
      </section>

      {/* Summary */}
      <section className="mb-8 bg-white p-5 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">Resumo Profissional</h3>
        <textarea
          value={data.summary}
          onChange={(e) => updateSummary(e.target.value)}
          rows={6}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-y"
        />
      </section>

      {/* Skills */}
      <section className="mb-8 bg-white p-5 rounded-xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-4 border-b pb-2">
          <h3 className="text-lg font-semibold text-gray-800">Competências Técnicas</h3>
          <button
            onClick={() => {
              const newSkills = [...data.skills, { category: '', items: [] }];
              useResumeStore.getState().updateData({ ...data, skills: newSkills });
            }}
            className="flex items-center gap-1 px-2 py-1 text-xs bg-green-600 hover:bg-green-700 text-white rounded transition-colors"
          >
            <Plus size={14} />
            Adicionar
          </button>
        </div>
        {data.skills.map((skillGroup, index) => (
          <div key={index} className="mb-4 pb-4 border-b border-gray-100 last:border-0 last:pb-0 last:mb-0">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-2">
              <div className="md:col-span-1">
                <label className="block text-xs font-medium text-gray-500 uppercase mb-1">Categoria</label>
                <input
                  type="text"
                  value={skillGroup.category}
                  onChange={(e) => {
                    const newSkills = [...data.skills];
                    newSkills[index].category = e.target.value;
                    useResumeStore.getState().updateData({ ...data, skills: newSkills });
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-gray-500 uppercase mb-1">Habilidades (separadas por vírgula)</label>
                <input
                  type="text"
                  value={skillGroup.items.join(', ')}
                  onChange={(e) => {
                    const newSkills = [...data.skills];
                    newSkills[index].items = e.target.value.split(',').map(s => s.trim()).filter(s => s);
                    useResumeStore.getState().updateData({ ...data, skills: newSkills });
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div className="flex items-end justify-end gap-1">
                <button
                  onClick={() => {
                    const newSkills = data.skills.filter((_, i) => i !== index);
                    useResumeStore.getState().updateData({ ...data, skills: newSkills });
                  }}
                  className="p-1.5 rounded hover:bg-red-50 text-red-600"
                  title="Excluir"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Experience */}
      <section className="mb-8 bg-white p-5 rounded-xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-4 border-b pb-2">
          <h3 className="text-lg font-semibold text-gray-800">Experiência Profissional</h3>
          <button
            onClick={addExperience}
            className="flex items-center gap-1 px-2 py-1 text-xs bg-green-600 hover:bg-green-700 text-white rounded transition-colors"
          >
            <Plus size={14} />
            Adicionar
          </button>
        </div>
        {data.experience.map((exp, index) => (
          <div key={exp.id} className="mb-6 pb-6 border-b border-gray-100 last:border-0 last:pb-0 last:mb-0">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-gray-500 uppercase mb-1">Empresa</label>
                <input
                  type="text"
                  value={exp.company}
                  onChange={(e) => updateExperience(exp.id, { company: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div className="md:col-span-1">
                <label className="block text-xs font-medium text-gray-500 uppercase mb-1">Cargo</label>
                <input
                  type="text"
                  value={exp.role}
                  onChange={(e) => updateExperience(exp.id, { role: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 uppercase mb-1">Período</label>
                <input
                  type="text"
                  value={exp.period}
                  onChange={(e) => updateExperience(exp.id, { period: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 uppercase mb-1">Localização</label>
                <input
                  type="text"
                  value={exp.location}
                  onChange={(e) => updateExperience(exp.id, { location: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>
            <div className="flex items-end justify-end gap-1 mt-2">
                <button
                  onClick={() => moveExperience(exp.id, 'up')}
                  disabled={index === 0}
                  className="p-1.5 rounded hover:bg-gray-100 disabled:opacity-30 disabled:hover:bg-transparent text-gray-500 hover:text-gray-700"
                  title="Mover para cima"
                >
                  <ChevronUp size={18} />
                </button>
                <button
                  onClick={() => moveExperience(exp.id, 'down')}
                  disabled={index === data.experience.length - 1}
                  className="p-1.5 rounded hover:bg-gray-100 disabled:opacity-30 disabled:hover:bg-transparent text-gray-500 hover:text-gray-700"
                  title="Mover para baixo"
                >
                  <ChevronDown size={18} />
                </button>
                <button
                  onClick={() => deleteExperience(exp.id)}
                  className="p-1.5 rounded hover:bg-red-50 text-red-600"
                  title="Excluir"
                >
                  <Trash2 size={18} />
                </button>
              </div>
              
            <div>
              <label className="block text-xs font-medium text-gray-500 uppercase mb-2">Descrição das Atividades</label>
              <textarea
                value={exp.description.join('\n')}
                onChange={(e) => updateExperience(exp.id, { description: e.target.value.split('\n') })}
                rows={5}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none resize-y"
                placeholder="Uma atividade por linha..."
              />
            </div>
          </div>
        ))}
      </section>

      {/* Projects */}
      <section className="mb-8 bg-white p-5 rounded-xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-4 border-b pb-2">
          <h3 className="text-lg font-semibold text-gray-800">Projetos Pessoais</h3>
          <button
            onClick={addProject}
            className="flex items-center gap-1 px-2 py-1 text-xs bg-green-600 hover:bg-green-700 text-white rounded transition-colors"
          >
            <Plus size={14} />
            Adicionar
          </button>
        </div>
        {data.projects.map((proj, index) => (
          <div key={proj.id} className="mb-6 pb-6 border-b border-gray-100 last:border-0 last:pb-0 last:mb-0">
            <div className="flex justify-end mb-2">
              <button
                onClick={() => deleteProject(proj.id)}
                className="flex items-center gap-1 px-2 py-1 text-xs text-red-600 hover:bg-red-50 rounded transition-colors"
              >
                <Trash2 size={14} />
                Excluir
              </button>
            </div>
            <div className="flex justify-between items-start mb-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
            <div>
                <label className="block text-xs font-medium text-gray-500 uppercase mb-1">Nome do Projeto</label>
                <input
                  type="text"
                  value={proj.name}
                  onChange={(e) => updateProject(proj.id, { name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 uppercase mb-1">URL / Link</label>
                <input
                  type="text"
                  value={proj.url}
                  onChange={(e) => updateProject(proj.id, { url: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-gray-500 uppercase mb-1">Stack Tecnológica</label>
                <input
                  type="text"
                  value={proj.stack}
                  onChange={(e) => updateProject(proj.id, { stack: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none font-mono text-sm"
                  placeholder="Ex: React, Node.js, Tailwind..."
                />
              </div>
            </div>
              <div className="flex flex-col gap-1 ml-2">
                <button
                  onClick={() => moveProject(proj.id, 'up')}
                  disabled={index === 0}
                  className="p-1.5 rounded hover:bg-gray-100 disabled:opacity-30 disabled:hover:bg-transparent text-gray-500 hover:text-gray-700"
                  title="Mover para cima"
                >
                  <ChevronUp size={18} />
                </button>
                <button
                  onClick={() => moveProject(proj.id, 'down')}
                  disabled={index === data.projects.length - 1}
                  className="p-1.5 rounded hover:bg-gray-100 disabled:opacity-30 disabled:hover:bg-transparent text-gray-500 hover:text-gray-700"
                  title="Mover para baixo"
                >
                  <ChevronDown size={18} />
                </button>
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-xs font-medium text-gray-500 uppercase mb-2">Descrição Curta</label>
              <textarea 
                value={proj.description} 
                onChange={(e) => updateProject(proj.id, { description: e.target.value })}
                rows={2}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none resize-y"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 uppercase mb-2">Destaques / Funcionalidades</label>
              <textarea 
                value={proj.highlights.join('\n')} 
                onChange={(e) => updateProject(proj.id, { highlights: e.target.value.split('\n') })}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none resize-y"
                placeholder="Um destaque por linha..."
              />
            </div>
          </div>
        ))}
      </section>
      
      <p className="text-xs text-gray-400 text-center mt-8 mb-4">
        As alterações são salvas automaticamente no seu navegador.
      </p>
    </div>
  );
};
