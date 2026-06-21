import { JSON_LD_SCHEMA } from '../config/seo';

export default function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_SCHEMA) }}
    />
  );
}
