import { ResumeData } from '@/stores/resumeStore';

interface TemplateProps {
  data: ResumeData;
}

export default function AcademicTemplate({ data }: TemplateProps) {
  return (
    <div className={`bg-white text-gray-900 p-8 font-${data.fontFamily}`}>
      {/* Academic Header */}
      <div className="text-center border-b-2 border-gray-300 pb-4 mb-6">
        <h1 className="text-3xl font-serif font-bold text-gray-900 mb-1">{data.fullName}</h1>
        <p className="text-lg text-gray-700 italic mb-2">{data.jobTitle}</p>
        <div className="flex justify-center gap-3 text-sm text-gray-600">
          {data.email && <span>{data.email}</span>}
          {data.phone && <span>•</span>}
          {data.phone && <span>{data.phone}</span>}
          {data.location && <span>•</span>}
          {data.location && <span>{data.location}</span>}
        </div>
        
        {data.socialLinks.length > 0 && (
          <div className="flex justify-center gap-3 mt-2 text-sm">
            {data.socialLinks.map((link) => (
              <a key={link.id} href={link.url} className="text-gray-700 hover:underline">
                {link.platform}
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Research Interests / Summary */}
      {data.summary && (
        <div className="mb-6">
          <h2 className="text-lg font-serif font-bold text-gray-900 mb-2 text-center">Research Interests</h2>
          <p className="text-gray-700 text-justify leading-relaxed">{data.summary}</p>
        </div>
      )}

      {/* Education (Most Important in Academic CV) */}
      {data.education.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-serif font-bold text-gray-900 mb-3 text-center border-b border-gray-300 pb-1">Education</h2>
          {data.education.map((edu) => (
            <div key={edu.id} className="mb-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-gray-900">{edu.degree} in {edu.field}</h3>
                  <p className="text-gray-700 italic">{edu.school}</p>
                </div>
                <span className="text-gray-600">
                  {edu.startDate} - {edu.current ? 'Present' : edu.endDate}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Research & Projects */}
      {data.projects.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-serif font-bold text-gray-900 mb-3 text-center border-b border-gray-300 pb-1">Research & Projects</h2>
          {data.projects.map((proj) => (
            <div key={proj.id} className="mb-4">
              <h3 className="font-bold text-gray-900">{proj.title}</h3>
              <p className="text-gray-700 text-sm text-justify mb-1">{proj.description}</p>
              {proj.technologies.length > 0 && (
                <p className="text-xs text-gray-600 italic">Keywords: {proj.technologies.join(', ')}</p>
              )}
              <div className="text-xs mt-1">
                {proj.liveUrl && <a href={proj.liveUrl} className="text-gray-700 underline mr-2">Publication</a>}
                {proj.githubUrl && <a href={proj.githubUrl} className="text-gray-700 underline">Repository</a>}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Academic Experience / Teaching */}
      {data.experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-serif font-bold text-gray-900 mb-3 text-center border-b border-gray-300 pb-1">Academic Experience</h2>
          {data.experience.map((exp) => (
            <div key={exp.id} className="mb-4">
              <div className="flex justify-between items-start mb-1">
                <div>
                  <h3 className="font-bold text-gray-900">{exp.position}</h3>
                  <p className="text-gray-700 italic">{exp.company}</p>
                </div>
                <span className="text-gray-600">
                  {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                </span>
              </div>
              <p className="text-gray-700 text-sm text-justify">{exp.description}</p>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-2 gap-6">
        {/* Skills / Technical Competencies */}
        {data.skills.length > 0 && (
          <div>
            <h2 className="text-lg font-serif font-bold text-gray-900 mb-2 text-center border-b border-gray-300 pb-1">Technical Skills</h2>
            <ul className="list-disc list-inside text-gray-700 text-sm space-y-1">
              {data.skills.map((skill, index) => (
                <li key={index}>{skill}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Languages */}
        {data.languages.length > 0 && (
          <div>
            <h2 className="text-lg font-serif font-bold text-gray-900 mb-2 text-center border-b border-gray-300 pb-1">Languages</h2>
            {data.languages.map((lang) => (
              <div key={lang.id} className="text-gray-700 text-sm mb-1">
                <span className="font-medium">{lang.name}:</span> <span className="capitalize">{lang.proficiency}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
