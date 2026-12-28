import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getAppScroller } from '../context/ScrollContext';
import {
  SITE_URL,
  updateMetaTags,
  insertStructuredData,
  generateOrganizationSchema,
  generateProductSchema,
  generateBreadcrumbSchema,
  generateProductKeywords,
} from '../utils/seo';
import {
  categoryMetadata,
  homeMetadata,
  productMetadata,
  searchMetadata,
} from '../seo/metadata';
import { categoryPath } from '../seo/paths';

export const useSEO = ({
  title,
  description,
  keywords,
  image,
  imageAlt,
  type = 'website',
  robots,
  twitterCard,
  canonicalPath,
  product = null,
  category = null
}) => {
  const location = useLocation();

  useEffect(() => {
    const url = canonicalPath || location.pathname;
    const baseUrl = SITE_URL;
    const fallback = homeMetadata();

    updateMetaTags({
      title: title || fallback.title,
      description: description || fallback.description,
      keywords: keywords || 'ElectroShock, componentes pc, hardware gaming, periféricos, Florencio Varela, Zona Sur',
      image: image ? `${baseUrl}${image}` : `${baseUrl}/logotipo_tiny.webp`,
      imageAlt: imageAlt || (product ? product.name : 'ElectroShock'),
      url: `${baseUrl}${url}`,
      type,
      robots: robots || 'index, follow',
      twitterCard
    });

    insertStructuredData(generateOrganizationSchema(), 'org-schema');

    if (product) {
      const canonicalProductUrl = `${baseUrl}${url}`;
      const productSchema = generateProductSchema(product, canonicalProductUrl);
      insertStructuredData(productSchema, 'product-schema');

      const breadcrumbs = [
        { name: 'Inicio', url: baseUrl },
        { name: product.category, url: `${baseUrl}${categoryPath(product.category)}` },
        { name: product.name, url: canonicalProductUrl }
      ];
      insertStructuredData(generateBreadcrumbSchema(breadcrumbs), 'breadcrumb-schema');
    } else if (category) {
      const breadcrumbs = [
        { name: 'Inicio', url: baseUrl },
        { name: category, url: `${baseUrl}${relatedCategoryPath(category, url)}` }
      ];
      insertStructuredData(generateBreadcrumbSchema(breadcrumbs), 'breadcrumb-schema');
    } else {
      ['product-schema', 'breadcrumb-schema'].forEach(id => {
        const element = document.getElementById(id);
        if (element) element.remove();
      });
    }

  }, [title, description, keywords, image, imageAlt, type, robots, twitterCard, canonicalPath, product, category, location]);

  useEffect(() => {
    const scroller = getAppScroller();
    if (scroller) scroller.scrollTop = 0;
    else window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [location.pathname]);
};

const relatedCategoryPath = (category, url) =>
  url.startsWith('/categoria/') ? url : categoryPath(category);

export const useProductSEO = (product, { robots } = {}) => {
  const meta = productMetadata(product);

  const keywords = product
    ? [generateProductKeywords(product), product.brand?.toLowerCase(), product.category?.toLowerCase()].filter(Boolean).join(', ')
    : 'ElectroShock, componentes pc, hardware gaming, tecnología, Florencio Varela';

  useSEO({
    ...meta,
    keywords,
    robots: robots ?? meta.robots,
    product: product || null
  });
};

export const useCategorySEO = (
  category,
  productCount,
  { robots, isKnownCategory = true, canonicalPath } = {}
) => {
  const meta = category
    ? categoryMetadata(category, productCount)
    : searchMetadata();

  useSEO({
    ...meta,
    canonicalPath: canonicalPath || meta.canonicalPath,
    robots: robots ?? meta.robots,
    category: category && isKnownCategory ? category : null
  });
};
