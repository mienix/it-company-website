import React from 'react'
import { Users, Award, Target, Zap } from 'lucide-react'

const About = () => {
  const features = [
    {
      icon: Users,
      title: 'Опытная команда',
      description: 'Наши разработчики имеют более 5 лет опыта в создании сложных IT-решений'
    },
    {
      icon: Award,
      title: 'Высокое качество',
      description: 'Используем лучшие практики разработки и современные технологии'
    },
    {
      icon: Target,
      title: 'Фокус на результат',
      description: 'Каждый проект направлен на достижение конкретных бизнес-целей'
    },
    {
      icon: Zap,
      title: 'Быстрая разработка',
      description: 'Agile-методология позволяет нам быстро адаптироваться и поставлять результат'
    }
  ]

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            О компании TechSolutions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Мы — команда профессионалов, которая превращает идеи в успешные цифровые продукты. 
            Наша миссия — помочь бизнесу расти с помощью инновационных технологий.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <div key={index} className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4 group-hover:bg-blue-200 transition-colors duration-200">
                <feature.icon className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-gray-50 rounded-2xl p-8 lg:p-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6">
                Наша история и ценности
              </h3>
              <div className="space-y-4 text-gray-600">
                <p>
                  Основанная в 2019 году, TechSolutions начинала как небольшая команда энтузиастов, 
                  стремящихся создавать качественные IT-решения для малого и среднего бизнеса.
                </p>
                <p>
                  Сегодня мы выросли в полноценную IT-компанию, которая успешно реализовала более 150 проектов 
                  для клиентов из различных отраслей — от стартапов до крупных корпораций.
                </p>
                <p>
                  Наши основные ценности: качество, инновации, прозрачность и долгосрочные партнерские отношения с клиентами.
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 text-center shadow-sm">
                <div className="text-3xl font-bold text-blue-600 mb-2">150+</div>
                <div className="text-sm text-gray-600">Завершенных проектов</div>
              </div>
              <div className="bg-white rounded-xl p-6 text-center shadow-sm">
                <div className="text-3xl font-bold text-blue-600 mb-2">50+</div>
                <div className="text-sm text-gray-600">Довольных клиентов</div>
              </div>
              <div className="bg-white rounded-xl p-6 text-center shadow-sm">
                <div className="text-3xl font-bold text-blue-600 mb-2">15</div>
                <div className="text-sm text-gray-600">Экспертов в команде</div>
              </div>
              <div className="bg-white rounded-xl p-6 text-center shadow-sm">
                <div className="text-3xl font-bold text-blue-600 mb-2">24/7</div>
                <div className="text-sm text-gray-600">Поддержка клиентов</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
