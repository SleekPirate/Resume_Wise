import type { ResumeData } from '@/stores/resumeStore';

interface TemplateProps {
  data: ResumeData;
}

export default function MinimalTemplate({ data }: TemplateProps) {
  const fontClass = data.fontFamily === 'serif' ? 'font-serif' : data.fontFamily === 'mono' ? 'font-mono' : 'font-sans';

  return (
    <div className={`p-12 bg-white text-gray-900 ${fontClass}`}>
      <div className="mb-6">
        <h1 className="text-3xl font-light mb-1">{data.fullName || 'Your Name'}</h1>
        <p className="text-base text-gray-600 mb-3">{data.jobTitle || 'Job Title'}</p>
        <div className="flex gap-3 text-xs text-gray-500">
          {data.email && <span>{data.email}</span>}
          {data.phone && <span>{data.phone}</span>}
          {data.location && <span>{data.location}</span>}
        </div>
      </div>

      {data.summary && (
        <div className="mb-5">
          <div className="text-sm leading-relaxed whitespace-pre-line">{data.summary}</div>
        </div>
      )}

      {data.experience.length > 0 && (
        <div className="mb-5">
          <h2 className="text-sm font-semibold mb-3 tracking-wider uppercase text-gray-500">Experience</h2>
          {data.experience.map((exp) => (
            <div key={exp.id} className="mb-4">
              <div className="flex justify-between items-baseline mb-1">
                <h3 className="font-medium text-sm">{exp.position} • {exp.company}</h3>
                <span className="text-xs text-gray-500">{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</span>
              </div>
              <div className="text-xs text-gray-700 leading-relaxed whitespace-pre-line">{exp.description}</div>
            </div>
          ))}
        </div>
      )}

      {data.education.length > 0 && (
        <div className="mb-5">
          <h2 className="text-sm font-semibold mb-3 tracking-wider uppercase text-gray-500">Education</h2>
          {data.education.map((edu) => (
            <div key={edu.id} className="mb-3">
              <div className="flex justify-between items-baseline">
                <h3 className="font-medium text-sm">{edu.degree} in {edu.field} • {edu.school}</h3>
                <span className="text-xs text-gray-500">{edu.startDate} - {edu.current ? 'Present' : edu.endDate}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {data.skills.length > 0 && (
        <div className="mb-10">
          <h2 className="text-xs uppercase tracking-widest text-gray-400 mb-6">Skills</h2>
          <p className="text-xs leading-relaxed">{data.skills.join(' • ')}</p>
        </div>
      )}

      {data.projects.length > 0 && (
        <div className="mb-10">
          <h2 className="text-xs uppercase tracking-widest text-gray-400 mb-6">Projects</h2>
          <div className="space-y-4">
            {data.projects.map((proj) => (
              <div key={proj.id}>
                <h3 className="font-medium text-gray-900">{proj.title}</h3>
                <p className="text-xs text-gray-600 mt-1 leading-relaxed">{proj.description}</p>
                {proj.technologies.length > 0 && (
                  <p className="text-xs text-gray-500 mt-1">{proj.technologies.join(' • ')}</p>
                )}
                <div className="flex gap-2 mt-1 text-xs text-gray-500">
                  {proj.liveUrl && <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gray-700">Demo</a>}
                  {proj.githubUrl && <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gray-700">Code</a>}
                  {proj.linkedinUrl && <a href={proj.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gray-700">LinkedIn</a>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {data.socialLinks.length > 0 && (
        <div className="mb-10">
          <h2 className="text-xs uppercase tracking-widest text-gray-400 mb-6">Links</h2>
          <div className="space-y-1">
            {data.socialLinks.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-xs text-gray-600 hover:text-gray-900 capitalize"
              >
                {link.platform}
              </a>
            ))}
          </div>
        </div>
      )}

      {data.languages.length > 0 && (
        <div>
          <h2 className="text-xs uppercase tracking-widest text-gray-400 mb-6">Languages</h2>
          <div className="space-y-1">
            {data.languages.map((lang) => (
              <div key={lang.id} className="text-xs text-gray-600">
                {lang.name} <span className="text-gray-400">({lang.proficiency})</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
