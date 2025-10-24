import { ResumeData } from '@/stores/resumeStore';

interface TemplateProps {
  data: ResumeData;
}

export default function ExecutiveTemplate({ data }: TemplateProps) {
  return (
    <div className={`bg-white text-gray-900 p-8 font-${data.fontFamily}`}>
      {/* Executive Header with Dark Background */}
      <div className="bg-gray-900 text-white p-6 -mx-8 -mt-8 mb-8">
        <h1 className="text-4xl font-bold mb-2">{data.fullName}</h1>
        <p className="text-xl text-gray-300 mb-3">{data.jobTitle}</p>
        <div className="flex flex-wrap gap-4 text-sm">
          {data.email && <span>{data.email}</span>}
          {data.phone && <span>|</span>}
          {data.phone && <span>{data.phone}</span>}
          {data.location && <span>|</span>}
          {data.location && <span>{data.location}</span>}
        </div>
        
        {data.socialLinks.length > 0 && (
          <div className="flex gap-4 mt-3 text-sm">
            {data.socialLinks.map((link) => (
              <a key={link.id} href={link.url} className="text-gray-300 hover:text-white">
                {link.platform}
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Executive Summary */}
      {data.summary && (
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-3 pb-2 border-b-2 border-gray-900">Executive Summary</h2>
          <p className="text-gray-700 leading-relaxed text-justify">{data.summary}</p>
        </div>
      )}

      {/* Professional Experience */}
      {data.experience.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-gray-900">Professional Experience</h2>
          {data.experience.map((exp) => (
            <div key={exp.id} className="mb-5">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{exp.position}</h3>
                  <p className="text-gray-700 font-medium">{exp.company}</p>
                </div>
                <span className="text-gray-600 font-medium">
                  {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                </span>
              </div>
              <p className="text-gray-700">{exp.description}</p>
            </div>
          ))}
        </div>
      )}

      {/* Key Projects */}
      {data.projects.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-gray-900">Key Projects</h2>
          {data.projects.map((proj) => (
            <div key={proj.id} className="mb-4">
              <h3 className="text-lg font-bold text-gray-900">{proj.title}</h3>
              <p className="text-gray-700 mb-2">{proj.description}</p>
              {proj.technologies.length > 0 && (
                <p className="text-sm text-gray-600">Technologies: {proj.technologies.join(', ')}</p>
              )}
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-2 gap-8">
        {/* Education */}
        {data.education.length > 0 && (
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-3 pb-2 border-b-2 border-gray-900">Education</h2>
            {data.education.map((edu) => (
              <div key={edu.id} className="mb-3">
                <h3 className="font-bold text-gray-900">{edu.degree}</h3>
                <p className="text-gray-700">{edu.field}</p>
                <p className="text-gray-700 font-medium">{edu.school}</p>
                <p className="text-sm text-gray-600">{edu.startDate} - {edu.current ? 'Present' : edu.endDate}</p>
              </div>
            ))}
          </div>
        )}

        {/* Skills & Languages */}
        <div>
          {data.skills.length > 0 && (
            <div className="mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-3 pb-2 border-b-2 border-gray-900">Core Competencies</h2>
              <div className="space-y-1">
                {data.skills.map((skill, index) => (
                  <div key={index} className="text-gray-700">• {skill}</div>
                ))}
              </div>
            </div>
          )}

          {data.languages.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-3 pb-2 border-b-2 border-gray-900">Languages</h2>
              {data.languages.map((lang) => (
                <div key={lang.id} className="text-gray-700 mb-1">
                  {lang.name} - <span className="capitalize">{lang.proficiency}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
