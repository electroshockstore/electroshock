const isGtagAvailable = () => {
  return typeof window !== 'undefined' && typeof window.gtag === 'function';
};

const formatProductForGA4 = (product, index = 0, listName = 'Product List') => {
  return {
    item_id: product.id?.toString() || 'unknown',
    item_name: product.name || 'Unknown Product',
    item_brand: product.brand || 'Unknown Brand',
    item_category: product.category || 'Uncategorized',
    item_variant: product.model || '',
    price: product.price || 0,
    quantity: 1,
    index: index,
    item_list_name: listName,
    item_list_id: listName.toLowerCase().replace(/\s+/g, '_')
  };
};

export const trackViewItemList = (products, listName = 'Product List') => {
  if (!isGtagAvailable() || !products || products.length === 0) return;

  try {
    const items = products.slice(0, 10).map((product, index) => 
      formatProductForGA4(product, index, listName)
    );

    window.gtag('event', 'view_item_list', {
      item_list_name: listName,
      item_list_id: listName.toLowerCase().replace(/\s+/g, '_'),
      items: items
    });

    if (import.meta.env.DEV) {
      console.log('📊 GA4: view_item_list', { listName, itemCount: items.length });
    }
  } catch (error) {
    console.error('Error tracking view_item_list:', error);
  }
};

export const trackSelectItem = (product, index = 0, listName = 'Product List') => {
  if (!isGtagAvailable() || !product) return;

  try {
    const item = formatProductForGA4(product, index, listName);

    window.gtag('event', 'select_item', {
      item_list_name: listName,
      item_list_id: listName.toLowerCase().replace(/\s+/g, '_'),
      items: [item]
    });

    if (import.meta.env.DEV) {
      console.log('📊 GA4: select_item', { productName: product.name, index });
    }
  } catch (error) {
    console.error('Error tracking select_item:', error);
  }
};

export const trackViewItem = (product) => {
  if (!isGtagAvailable() || !product) return;

  try {
    const item = formatProductForGA4(product);

    window.gtag('event', 'view_item', {
      currency: 'ARS',
      value: product.price || 0,
      items: [item]
    });

    if (import.meta.env.DEV) {
      console.log('📊 GA4: view_item', { productName: product.name, price: product.price });
    }
  } catch (error) {
    console.error('Error tracking view_item:', error);
  }
};

export const trackWhatsAppClick = (product, actionType = 'consult') => {
  if (!isGtagAvailable() || !product) return;

  try {
    window.gtag('event', 'whatsapp_click', {
      event_category: 'engagement',
      event_label: product.name,
      product_id: product.id?.toString(),
      product_name: product.name,
      product_category: product.category,
      product_price: product.price,
      action_type: actionType,
      value: product.price || 0
    });

    if (import.meta.env.DEV) {
      console.log('📊 GA4: whatsapp_click', { productName: product.name, actionType });
    }
  } catch (error) {
    console.error('Error tracking whatsapp_click:', error);
  }
};

export const trackAddToCart = (product, quantity = 1) => {
  if (!isGtagAvailable() || !product) return;

  try {
    const item = formatProductForGA4(product);
    item.quantity = quantity;

    window.gtag('event', 'add_to_cart', {
      currency: 'ARS',
      value: (product.price || 0) * quantity,
      items: [item]
    });

    if (import.meta.env.DEV) {
      console.log('📊 GA4: add_to_cart', { productName: product.name, quantity });
    }
  } catch (error) {
    console.error('Error tracking add_to_cart:', error);
  }
};

export const trackBeginCheckout = (products, totalValue) => {
  if (!isGtagAvailable() || !products || products.length === 0) return;

  try {
    const items = products.map((product, index) => 
      formatProductForGA4(product, index, 'PC Builder')
    );

    window.gtag('event', 'begin_checkout', {
      currency: 'ARS',
      value: totalValue || 0,
      items: items
    });

    if (import.meta.env.DEV) {
      console.log('📊 GA4: begin_checkout', { itemCount: items.length, totalValue });
    }
  } catch (error) {
    console.error('Error tracking begin_checkout:', error);
  }
};

export const trackSearch = (searchTerm, resultsCount = 0) => {
  if (!isGtagAvailable() || !searchTerm) return;

  try {
    window.gtag('event', 'search', {
      search_term: searchTerm,
      results_count: resultsCount
    });

    if (import.meta.env.DEV) {
      console.log('📊 GA4: search', { searchTerm, resultsCount });
    }
  } catch (error) {
    console.error('Error tracking search:', error);
  }
};

export const trackViewCategory = (categoryName, productCount = 0) => {
  if (!isGtagAvailable() || !categoryName) return;

  try {
    window.gtag('event', 'view_category', {
      event_category: 'navigation',
      event_label: categoryName,
      category_name: categoryName,
      product_count: productCount
    });

    if (import.meta.env.DEV) {
      console.log('📊 GA4: view_category', { categoryName, productCount });
    }
  } catch (error) {
    console.error('Error tracking view_category:', error);
  }
};

export const trackShareProduct = (product, method = 'unknown') => {
  if (!isGtagAvailable() || !product) return;

  try {
    window.gtag('event', 'share', {
      method: method,
      content_type: 'product',
      item_id: product.id?.toString(),
      content_id: product.id?.toString(),
      product_name: product.name
    });

    if (import.meta.env.DEV) {
      console.log('📊 GA4: share', { productName: product.name, method });
    }
  } catch (error) {
    console.error('Error tracking share:', error);
  }
};

export const trackPCBuilderAction = (action, componentCategory = '', productName = '') => {
  if (!isGtagAvailable()) return;

  try {
    window.gtag('event', 'pc_builder_action', {
      event_category: 'pc_builder',
      event_label: action,
      action: action,
      component_category: componentCategory,
      product_name: productName
    });

    if (import.meta.env.DEV) {
      console.log('📊 GA4: pc_builder_action', { action, componentCategory });
    }
  } catch (error) {
    console.error('Error tracking pc_builder_action:', error);
  }
};

export default {
  trackViewItemList,
  trackSelectItem,
  trackViewItem,
  trackWhatsAppClick,
  trackAddToCart,
  trackBeginCheckout,
  trackSearch,
  trackViewCategory,
  trackShareProduct,
  trackPCBuilderAction
};
