import { Helmet } from 'react-helmet-async'

export default function SEO({ 
  title = "Permis Concept — Auto-école Paris 18ème",
  description = "Auto-école à Paris 18ème. Permis B, Permis Moto A2, Conduite accompagnée, Permis accéléré. Moniteur Alain, diplômé d'État. Financement CPF et 1€/jour disponible.",
  keywords = "auto-école paris 18, permis de conduire paris 18ème, permis B paris pas cher, permis accéléré paris, financement CPF permis paris, conduite accompagnée paris 18",
  image = "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1200&q=85",
}) {
  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'DrivingSchool',
    'name': 'Permis Concept',
    'description': description,
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': '21 rue de la Chapelle',
      'addressLocality': 'Paris',
      'postalCode': '75018',
      'addressCountry': 'FR'
    },
    'telephone': '[Téléphone]',
    'email': '[Email]',
    'openingHoursSpecification': [
      {
        '@type': 'OpeningHoursSpecification',
        'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        'opens': '09:00',
        'closes': '19:00'
      },
      {
        '@type': 'OpeningHoursSpecification',
        'dayOfWeek': 'Saturday',
        'opens': '09:00',
        'closes': '17:00'
      }
    ]
  }

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <script type="application/ld+json">
        {JSON.stringify(schemaData)}
      </script>
    </Helmet>
  )
}
