import React from 'react'
import { Globe, Smartphone, Database, Cloud, Shield, Cog } from 'lucide-react'
import { Button } from '@/components/ui/button'

const Services = () => {
  const services = [
    {
      icon: Globe,
      title: 'Веб-разработка',
      description: 'Создаем современные веб-приложения и сайты с использованием React, Vue.js, Node.js',
      features: ['Адаптивный дизайн', 'SEO-оптимизация', 'Высокая производительность'],
      price: 'от 150,000 ₽'
    },
    {
      icon: Smartphone,
      title: 'Мобильная разработка',
      description: 'Разрабатываем нативные и кроссплатформенные мобильные приложения',
      features: ['iOS и Android', 'React Native', 'Flutter'],
      price: 'от 200,000 ₽'
    },
    {
      icon: Database,
      title: 'Backend разработка',
      description: 'Создаем надежные серверные решения и API для ваших приложений',
      features: ['REST API', 'GraphQL', 'Микросервисы'],
      price: 'от 100,000 ₽'
    },
    {
      icon: Cloud,
      title: 'Облачные решения',
      description: 'Помогаем перенести инфраструктуру в облако и настроить DevOps процессы',
      features: ['AWS, Azure, GCP', 'Docker, Kubernetes', 'CI/CD'],
      price: 'от 80,000 ₽'
    },
    {
      icon: Shield,
      title: 'Информационная безопасность',
      description: 'Обеспечиваем защиту ваших данных и соответствие стандартам безопасности',
      features: ['Аудит безопасности', 'Защита от атак', 'Соответствие GDPR'],
      price: 'от 120,000 ₽'
    },
    {
      icon: Cog,
      title: 'Техническая поддержка',
      description: 'Предоставляем круглосуточную поддержку и сопровождение ваших проектов',
      features: ['24/7 мониторинг', 'Быстрое реагирование', 'Регулярные обновления'],
      price: 'от 50,000 ₽/мес'
    }
  ]

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Наши услуги
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Предлагаем полный спектр IT-услуг для развития вашего бизнеса — 
            от разработки до поддержки готовых решений.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-center mb-4">
                <div className="bg-blue-100 p-3 rounded-lg mr-4">
                  <service.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">{service.title}</h3>
              </div>
              
              <p className="text-gray-600 mb-6">{service.description}</p>
              
              <ul className="space-y-2 mb-6">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-blue-600">{service.price}</span>
                <Button variant="outline" size="sm">
                  Подробнее
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="bg-blue-600 rounded-2xl p-8 lg:p-12 text-white">
            <h3 className="text-2xl lg:text-3xl font-bold mb-4">
              Нужно индивидуальное решение?
            </h3>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Мы создаем уникальные IT-решения под специфические потребности вашего бизнеса. 
              Обсудим ваш проект и предложим оптимальный вариант.
            </p>
            <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100">
              Получить консультацию
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services
