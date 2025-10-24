import { ResumeData } from '@/stores/resumeStore';

interface TemplateProps {
  data: ResumeData;
}

export default function MinimalistTemplate({ data }: TemplateProps) {
  return (
    <div className={`bg-white text-gray-900 p-12 font-${data.fontFamily}`}>
      {/* Ultra Minimal Header */}
      <div className="mb-12">
        <h1 className="text-5xl font-light text-gray-900 mb-1">{data.fullName}</h1>
        <p className="text-xl text-gray-500">{data.jobTitle}</p>
        <div className="mt-4 text-sm text-gray-500 space-x-3">
          {data.email && <span>{data.email}</span>}
          {data.phone && <span>{data.phone}</span>}
          {data.location && <span>{data.location}</span>}
        </div>
        
        {data.socialLinks.length > 0 && (
          <div className="mt-2 text-sm text-gray-500 space-x-3">
            {data.socialLinks.map((link) => (
              <a key={link.id} href={link.url} className="hover:text-gray-900">
                {link.platform}
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Summary */}
      {data.summary && (
        <div className="mb-10">
          <p className="text-gray-700 leading-relaxed">{data.summary}</p>
        </div>
      )}

      {/* Experience */}
      {data.experience.length > 0 && (
        <div className="mb-10">
          <h2 className="text-xs uppercase tracking-widest text-gray-400 mb-6">Experience</h2>
          <div className="space-y-6">
            {data.experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-medium text-gray-900">{exp.position}</h3>
                  <span className="text-xs text-gray-400">
                    {exp.startDate} — {exp.current ? 'Present' : exp.endDate}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-2">{exp.company}</p>
                <p className="text-sm text-gray-700">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {data.projects.length > 0 && (
        <div className="mb-10">
          <h2 className="text-xs uppercase tracking-widest text-gray-400 mb-6">Projects</h2>
          <div className="space-y-4">
            {data.projects.map((proj) => (
              <div key={proj.id}>
                <h3 className="font-medium text-gray-900">{proj.title}</h3>
                <p className="text-sm text-gray-700 mb-1">{proj.description}</p>
                {proj.technologies.length > 0 && (
                  <p className="text-xs text-gray-500">{proj.technologies.join(' · ')}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {data.education.length > 0 && (
        <div className="mb-10">
          <h2 className="text-xs uppercase tracking-widest text-gray-400 mb-6">Education</h2>
          <div className="space-y-4">
            {data.education.map((edu) => (
              <div key={edu.id}>
                <h3 className="font-medium text-gray-900">{edu.degree} in {edu.field}</h3>
                <p className="text-sm text-gray-600">{edu.school}</p>
                <p className="text-xs text-gray-400">
                  {edu.startDate} — {edu.current ? 'Present' : edu.endDate}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {data.skills.length > 0 && (
        <div className="mb-10">
          <h2 className="text-xs uppercase tracking-widest text-gray-400 mb-4">Skills</h2>
          <p className="text-sm text-gray-700">{data.skills.join(' · ')}</p>
        </div>
      )}

      {/* Languages */}
      {data.languages.length > 0 && (
        <div>
          <h2 className="text-xs uppercase tracking-widest text-gray-400 mb-4">Languages</h2>
          <div className="text-sm text-gray-700 space-y-1">
            {data.languages.map((lang) => (
              <div key={lang.id}>
                {lang.name} <span className="text-gray-500">({lang.proficiency})</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
