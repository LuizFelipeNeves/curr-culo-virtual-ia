import React from 'react';
import { useResumeStore } from '../store/useResumeStore';
import { Mail, MapPin, Linkedin, Github, Globe } from 'lucide-react';

export const ResumePreview = () => {
  const { data } = useResumeStore();
  const { personalInfo, summary, skills, experience, projects } = data;

  return (
    <div
      className="bg-white text-gray-900 font-sans p-8 mx-auto print:p-6 print:w-full print:m-0 print:mx-auto"
      style={{ width: '210mm', minHeight: '297mm', boxSizing: 'border-box' }}
    >
      {/* Header */}
      <header className="border-b-2 border-gray-800 pb-3 mb-3">
        <h1 className="text-xl font-bold text-gray-900 tracking-tight uppercase mb-0.5">
          {personalInfo.name}
        </h1>
        <h2 className="text-sm font-medium text-gray-600 mb-3">
          {personalInfo.title}
        </h2>

        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-600">
          {personalInfo.location && (
            <div className="flex items-center gap-1">
              <MapPin size={12} className="text-gray-400" />
              <span>{personalInfo.location}</span>
            </div>
          )}
          {personalInfo.email && (
            <div className="flex items-center gap-1">
              <Mail size={12} className="text-gray-400" />
              <span>{personalInfo.email}</span>
            </div>
          )}
          {personalInfo.linkedin && (
            <div className="flex items-center gap-1">
              <Linkedin size={12} className="text-gray-400" />
              <span>{personalInfo.linkedin.replace(/^https?:\/\/(www\.)?/, '')}</span>
            </div>
          )}
          {personalInfo.github && (
            <div className="flex items-center gap-1">
              <Github size={12} className="text-gray-400" />
              <span>{personalInfo.github.replace(/^https?:\/\/(www\.)?/, '')}</span>
            </div>
          )}
        </div>
      </header>

      {/* Summary */}
      {summary && (
        <section className="mb-3 break-inside-avoid">
          <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-2 border-b border-gray-200 pb-0.5">
            Resumo Profissional
          </h3>
          <div className="text-xs leading-normal text-gray-700 whitespace-pre-wrap text-justify">
            {summary}
          </div>
        </section>
      )}

      {/* Skills */}
      {skills && skills.length > 0 && (
        <section className="mb-3 break-inside-avoid">
          <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-2 border-b border-gray-200 pb-0.5">
            Competências Técnicas
          </h3>
          <div className="grid grid-cols-1 gap-1">
            {skills.map((skillGroup, idx) => (
              <div key={idx} className="text-xs">
                <span className="font-bold text-gray-900 mr-1">{skillGroup.category}:</span>
                <span className="text-gray-700">{skillGroup.items.join(', ')}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Experience */}
      {experience && experience.length > 0 && (
        <section className="mb-3 break-inside-avoid">
          <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-2 border-b border-gray-200 pb-0.5">
            Experiência Profissional
          </h3>
          <div className="space-y-3">
            {experience.map((exp) => (
              <div key={exp.id} className="break-inside-avoid">
                <div className="flex justify-between items-baseline">
                  <h4 className="text-sm font-bold text-gray-900">{exp.company}</h4>
                  <span className="text-xs font-bold text-gray-600 whitespace-nowrap ml-2">{exp.period}</span>
                </div>
                <div className="flex justify-between items-baseline mb-1">
                  <span className="text-xs font-semibold text-gray-800 italic">{exp.role}</span>
                  <span className="text-xs text-gray-500">{exp.location}</span>
                </div>
                <ul className="list-disc list-inside text-xs text-gray-700 space-y-0.5 ml-1">
                  {exp.description.map((item, idx) => (
                    <li key={idx} className="leading-normal text-justify">{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects && projects.length > 0 && (
        <section className="mb-3 break-inside-avoid">
          <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-2 border-b border-gray-200 pb-0.5">
            Projetos Pessoais
          </h3>
          <div className="space-y-2">
            {projects.map((proj) => (
              <div key={proj.id} className="break-inside-avoid">
                <div className="flex items-baseline gap-1.5">
                  <h4 className="text-xs font-bold text-gray-900">{proj.name}</h4>
                  {proj.url && (
                    <a href={proj.url} target="_blank" rel="noreferrer" className="text-xs text-blue-600 hover:underline flex items-center gap-0.5">
                      <Globe size={10} />
                      {proj.url.replace(/^https?:\/\/(www\.)?/, '')}
                    </a>
                  )}
                </div>
                <p className="text-xs text-gray-800 mb-0.5 font-medium">{proj.description}</p>
                {proj.highlights && proj.highlights.length > 0 && (
                  <ul className="list-disc list-inside text-xs text-gray-700 space-y-0.5 ml-1 mb-0.5">
                    {proj.highlights.map((highlight, idx) => (
                      <li key={idx} className="leading-normal text-justify">{highlight}</li>
                    ))}
                  </ul>
                )}
                {proj.stack && (
                  <p className="text-xs text-gray-600 font-mono">
                    <span className="font-bold text-gray-700">Stack:</span> {proj.stack}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
