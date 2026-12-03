
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import { getSlugFromCategory } from '../../../utils/slugify';

const Breadcrumb = ({ category, productName }) => {
  const categorySlug = category ? getSlugFromCategory(category) : '';
  const shortName =
    productName && productName.length > 34
      ? `${productName.slice(0, 34)}…`
      : productName;

  return (
    <nav
      aria-label="Migas de pan"
      className="flex min-w-0 items-center gap-3 font-mono text-[13px] font-bold uppercase leading-none tracking-[0.14em]"
    >
      <Link
        to="/"
        aria-label="Ir al inicio"
        title="Inicio"
        className="flex h-9 w-9 flex-shrink-0 items-center justify-center text-slate-400 transition-colors duration-150 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
      >
        <Home className="h-[19px] w-[19px]" strokeWidth={2.25} />
      </Link>

      {category && (
        <>
          <span aria-hidden="true" className="select-none text-slate-300 text-[15px]">
            /
          </span>
          <Link
            to={`/categoria/${categorySlug}`}
            title={category}
            className="min-w-0 max-w-[46vw] flex-shrink-0 truncate text-slate-500 underline-offset-[6px] transition-colors duration-150 hover:text-blue-600 hover:underline hover:decoration-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 sm:max-w-[280px]"
          >
            {category}
          </Link>
        </>
      )}

      {shortName && (
        <>
          <span aria-hidden="true" className="hidden select-none text-slate-300 text-[15px] sm:inline">
            /
          </span>
          <span
            title={productName}
            aria-current="page"
            className="hidden min-w-0 flex-1 items-center gap-2.5 text-slate-900 sm:flex"
          >
            <span aria-hidden="true" className="h-2 w-2 flex-shrink-0 bg-blue-600" />
            <span className="truncate">{shortName}</span>
          </span>
        </>
      )}
    </nav>
  );
};

export default Breadcrumb;
