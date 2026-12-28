import PropTypes from 'prop-types';

const BARCODE_STYLE = {
  backgroundImage:
    'repeating-linear-gradient(to right, #0e0e0e 0 2px, transparent 2px 4px, #0e0e0e 4px 6px, transparent 6px 9px, #0e0e0e 9px 10px, transparent 10px 14px, #0e0e0e 14px 17px, transparent 17px 19px)',
};

const TechBarcode = ({ className = 'h-3 w-10' }) => (
  <span aria-hidden="true" className={`block shrink-0 ${className}`} style={BARCODE_STYLE} />
);

TechBarcode.propTypes = {
  className: PropTypes.string,
};

export default TechBarcode;
