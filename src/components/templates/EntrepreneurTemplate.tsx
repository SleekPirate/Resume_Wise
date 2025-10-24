import { ResumeData } from '@/stores/resumeStore';

interface TemplateProps {
  data: ResumeData;
}

export default function EntrepreneurTemplate({ data }: TemplateProps) {
  return (
    <div className={`bg-white text-gray-900 p-8 font-${data.fontFamily}`}>
      {/* Bold Entrepreneur Header */}
      <div className="mb-6">
        <h1 className="text-5xl font-extrabold text-gray-900 mb-2">{data.fullName}</h1>
        <p className="text-2xl font-bold text-green-600 mb-3">{data.jobTitle}</p>
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
          {data.email && <span className="border border-gray-300 px-2 py-1 rounded">{data.email}</span>}
          {data.phone && <span className="border border-gray-300 px-2 py-1 rounded">{data.phone}</span>}
          {data.location && <span className="border border-gray-300 px-2 py-1 rounded">{data.location}</span>}
        </div>
        
        {data.socialLinks.length > 0 && (
          <div className="flex gap-2">
            {data.socialLinks.map((link) => (
              <a key={link.id} href={link.url} className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700">
                {link.platform}
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Vision Statement */}
      {data.summary && (
        <div className="mb-6 bg-green-50 p-4 rounded border-l-4 border-green-600">
          <h2 className="text-lg font-bold text-green-800 mb-2">Vision & Mission</h2>
          <p className="text-gray-800 font-medium italic">{data.summary}</p>
        </div>
      )}

      {/* Key Ventures / Projects */}
      {data.projects.length > 0 && (
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Key Ventures</h2>
          {data.projects.map((proj) => (
            <div key={proj.id} className="mb-4 border-l-4 border-green-600 pl-4">
              <h3 className="text-xl font-bold text-gray-900">{proj.title}</h3>
              <p className="text-gray-700 mb-2">{proj.description}</p>
              {proj.technologies.length > 0 && (
                <div className="flex flex-wrap gap-1 mb-2">
                  {proj.technologies.map((tech, i) => (
                    <span key={i} className="bg-green-100 text-green-800 px-2 py-0.5 rounded text-xs font-medium">
                      {tech}
                    </span>
                  ))}
                </div>
              )}
              <div className="flex gap-3 text-sm">
                {proj.liveUrl && <a href={proj.liveUrl} className="text-green-600 font-bold">🚀 Live Project</a>}
                {proj.githubUrl && <a href={proj.githubUrl} className="text-green-600 font-bold">💼 Details</a>}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Professional Journey */}
      {data.experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Professional Journey</h2>
          {data.experience.map((exp) => (
            <div key={exp.id} className="mb-4">
              <div className="flex justify-between items-start mb-1">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{exp.position}</h3>
                  <p className="text-green-700 font-semibold">{exp.company}</p>
                </div>
                <span className="text-sm text-gray-600 font-medium bg-gray-100 px-2 py-1 rounded">
                  {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                </span>
              </div>
              <p className="text-gray-700">{exp.description}</p>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-3 gap-6">
        {/* Education */}
        {data.education.length > 0 && (
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Education</h2>
            {data.education.map((edu) => (
              <div key={edu.id} className="mb-3">
                <h3 className="font-bold text-gray-900">{edu.degree}</h3>
                <p className="text-sm text-gray-700">{edu.field}</p>
                <p className="text-sm text-green-700">{edu.school}</p>
              </div>
            ))}
          </div>
        )}

        {/* Core Skills */}
        {data.skills.length > 0 && (
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Core Skills</h2>
            <div className="space-y-1">
              {data.skills.map((skill, index) => (
                <div key={index} className="text-gray-700 font-medium">✓ {skill}</div>
              ))}
            </div>
          </div>
        )}

        {/* Languages */}
        {data.languages.length > 0 && (
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Languages</h2>
            {data.languages.map((lang) => (
              <div key={lang.id} className="text-gray-700 mb-1">
                <span className="font-bold">{lang.name}</span> - <span className="capitalize">{lang.proficiency}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
