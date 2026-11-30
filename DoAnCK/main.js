(function () {
  const STORAGE_KEYS = {
    PRODUCTS: 'miennam_products',
    LIKED_IDS: 'miennam_liked_ids',
    FEEDBACKS: 'miennam_feedbacks',
    USERS: 'miennam_users',
    CURRENT_USER: 'miennam_current_user'
  };

  const DEFAULT_PRODUCTS = [
    {
      id: 'sp-01',
      name: 'Hủ tiếu Nam Vang',
      province: 'TP. Hồ Chí Minh',
      category: 'Món nước',
      price: 55000,
      image: 'images/product-01.jpg',
      shortDesc: 'Nước dùng xương hầm ngọt thanh, sợi hủ tiếu dai nhẹ ăn kèm tôm tươi, thịt bằm và trứng cút.',
      ingredients: 'Sợi hủ tiếu dai, xương ống heo, tôm sú, thịt nạc bằm, gan heo, trứng cút, cần tây, hẹ, giá sống, tỏi phi.',
      story: 'Du nhập vào Sài Gòn từ giữa thế kỷ XX rồi được người Nam Bộ biến tấu hài hòa giữa vị ngọt thanh của xương hầm và hương thơm tỏi phi, hủ tiếu Nam Vang trở thành bữa sáng quen thuộc từ hẻm nhỏ đến đại lộ.',
      likes: 42
    },
    {
      id: 'sp-02',
      name: 'Cơm tấm Sài Gòn',
      province: 'TP. Hồ Chí Minh',
      category: 'Món khô',
      price: 48000,
      image: 'images/product-02.jpg',
      shortDesc: 'Hạt gạo tấm tơi thơm ăn cùng sườn nướng mật ong cháy cạnh, bì thính, chả trứng và nước mắm kẹo.',
      ingredients: 'Gạo tấm, sườn cốt lết ướp sả mật ong, bì heo trộn thính, chả trứng hấp, trứng ốp la, mỡ hành, đồ chua, nước mắm pha.',
      story: 'Khởi nguồn là món ăn bình dân của người nông dân tận dụng hạt gạo vỡ sau vụ mùa, cơm tấm Sài Gòn ngày nay là biểu tượng ẩm thực đường phố hấp dẫn thực khách suốt bốn mùa.',
      likes: 64
    },
    {
      id: 'sp-03',
      name: 'Bánh xèo Miền Tây',
      province: 'Cần Thơ',
      category: 'Bánh & Ăn vặt',
      price: 45000,
      image: 'images/product-03.jpg',
      shortDesc: 'Vỏ bánh vàng ươm pha nước cốt dừa giòn rụm, nhân tôm thịt củ sắn cuốn cùng rau vườn chấm mắm chua ngọt.',
      ingredients: 'Bột gạo, nước cốt dừa, bột nghệ, tôm đất, thịt ba rọi, đậu xanh, giá đỗ, củ sắn, cải bẹ xanh, rau rừng, nước mắm tỏi ớt.',
      story: 'Tiếng xèo vui tai khi tráng bột vào chảo nóng gợi nhắc những buổi chiều mưa quê hương. Bánh xèo Miền Tây có kích thước lớn, vỏ mỏng giòn rìa và thơm béo mùi cốt dừa tự nhiên.',
      likes: 51
    },
    {
      id: 'sp-04',
      name: 'Lẩu mắm Cần Thơ',
      province: 'Cần Thơ',
      category: 'Món nước',
      price: 185000,
      image: 'images/product-04.jpg',
      shortDesc: 'Nước lẩu mắm cá linh đậm đà quyện sả ớt, nhúng cùng cá hú, tôm mực và hàng chục loại rau đồng.',
      ingredients: 'Mắm cá linh, mắm cá sặc, nước dừa tươi, sả băm, cá basa, tôm sú, thịt ba chỉ, cà tím, bông điên điển, bông súng, rau nhút.',
      story: 'Được xem là bản giao hưởng của miền sông nước Cửu Long, nồi lẩu mắm hội tụ trọn vẹn sản vật mùa nước nổi, gắn kết mọi người bên bếp lửa ấm cúng.',
      likes: 39
    },
    {
      id: 'sp-05',
      name: 'Bánh pía Sóc Trăng',
      province: 'Sóc Trăng',
      category: 'Bánh & Ăn vặt',
      price: 65000,
      image: 'images/product-05.jpg',
      shortDesc: 'Vỏ bánh ngàn lớp mềm mịn ôm trọn nhân đậu xanh nhuyễn, sầu riêng thơm lừng và lòng đỏ trứng muối bùi béo.',
      ingredients: 'Bột mì, đậu xanh cà vỏ, cơm sầu riêng tươi, lòng đỏ trứng vịt muối, mứt bí, đường cát, dầu thực vật.',
      story: 'Ra đời từ cộng đồng người Hoa định cư tại Sóc Trăng, bánh pía trải qua hàng trăm năm cải tiến để đạt đến độ dẻo thơm đặc trưng, là món quà biếu trứ danh của vùng Tây Nam Bộ.',
      likes: 33
    },
    {
      id: 'sp-06',
      name: 'Gỏi cuốn tôm thịt',
      province: 'Bến Tre',
      category: 'Món khô',
      price: 35000,
      image: 'images/product-06.jpg',
      shortDesc: 'Bánh tráng dẻo gói gọn tôm luộc đỏ au, thịt ba chỉ, bún tươi và rau thơm, chấm tương đậu phộng béo bùi.',
      ingredients: 'Bánh tráng mỏng, tôm tươi, thịt ba chỉ luộc, bún tươi, xà lách, hẹ lá, rau thơm, tương đen, đậu phộng rang giã nhỏ.',
      story: 'Nhẹ nhàng, thanh mát và cân bằng dinh dưỡng, gỏi cuốn là món khai vị quen thuộc trong các buổi họp mặt gia đình lẫn những gánh hàng rong thân thuộc khắp Nam Bộ.',
      likes: 47
    }
  ];

  const state = {
    search: '',
    category: 'Tất cả',
    sort: 'default',
    authTab: 'login'
  };

  function createFallbackSvg(label) {
    const safeLabel = (label || 'Đặc sản Miền Nam').replace(/[<>"]/g, '').slice(0, 32);
    const svg = '<svg xmlns="http:' + String.fromCharCode(47, 47) + 'www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">'
      + '<rect width="800" height="600" fill="#FEF3C7"/>'
      + '<rect x="56" y="76" width="688" height="448" rx="24" fill="#FFFFFF" stroke="#E4E4E7" stroke-width="2"/>'
      + '<text x="400" y="290" text-anchor="middle" font-family="sans-serif" font-size="34" font-weight="700" fill="#18181B">' + safeLabel + '</text>'
      + '<text x="400" y="340" text-anchor="middle" font-family="sans-serif" font-size="20" fill="#D97706">Miền Ngon Vị Nam</text>'
      + '</svg>';
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }

  window.handleImgError = function (img) {
    if (!img || img.dataset.fallbackApplied === '1') {
      return;
    }
    img.dataset.fallbackApplied = '1';
    img.onerror = null;
    img.src = createFallbackSvg(img.alt);
  };

  function readStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) {
        return fallback;
      }
      return JSON.parse(raw);
    } catch (err) {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      showToast('Không thể lưu dữ liệu vào bộ nhớ trình duyệt.', 'error');
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatVnd(amount) {
    const num = Number(amount) || 0;
    return num.toLocaleString('vi-VN') + 'đ';
  }

  function ensureProducts() {
    const existing = readStorage(STORAGE_KEYS.PRODUCTS, null);
    if (!Array.isArray(existing) || existing.length === 0) {
      writeStorage(STORAGE_KEYS.PRODUCTS, DEFAULT_PRODUCTS);
      return DEFAULT_PRODUCTS.map(function (item) {
        return Object.assign({}, item);
      });
    }
    return existing;
  }

  function getLikedIds() {
    const ids = readStorage(STORAGE_KEYS.LIKED_IDS, []);
    return Array.isArray(ids) ? ids : [];
  }

  function toggleLike(productId) {
    const products = ensureProducts();
    const likedIds = getLikedIds();
    const index = likedIds.indexOf(productId);
    const product = products.find(function (item) {
      return item.id === productId;
    });
    if (!product) {
      return;
    }
    if (index >= 0) {
      likedIds.splice(index, 1);
      product.likes = Math.max(0, (Number(product.likes) || 0) - 1);
    } else {
      likedIds.push(productId);
      product.likes = (Number(product.likes) || 0) + 1;
    }
    writeStorage(STORAGE_KEYS.LIKED_IDS, likedIds);
    writeStorage(STORAGE_KEYS.PRODUCTS, products);
    refreshProductViews();
    const dishModal = document.getElementById('dishModal');
    if (dishModal && dishModal.classList.contains('is-open') && dishModal.dataset.productId === productId) {
      openDishModal(productId);
    }
  }

  function showToast(message, type) {
    const container = document.getElementById('toastContainer');
    if (!container) {
      return;
    }
    const toast = document.createElement('div');
    toast.className = 'toast' + (type ? ' toast-' + type : '');
    toast.textContent = message;
    container.appendChild(toast);
    requestAnimationFrame(function () {
      toast.classList.add('is-visible');
    });
    setTimeout(function () {
      toast.classList.remove('is-visible');
      setTimeout(function () {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 260);
    }, 3200);
  }

  function setFieldError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const errorEl = document.getElementById(errorId);
    if (errorEl) {
      errorEl.textContent = message || '';
    }
    if (input) {
      if (message) {
        input.classList.add('input-error');
      } else {
        input.classList.remove('input-error');
      }
    }
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function injectGlobalOverlays() {
    if (!document.getElementById('toastContainer')) {
      const toastContainer = document.createElement('div');
      toastContainer.id = 'toastContainer';
      toastContainer.className = 'toast-container';
      toastContainer.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastContainer);
    }

    if (!document.getElementById('dishModal')) {
      const dishModal = document.createElement('div');
      dishModal.id = 'dishModal';
      dishModal.className = 'modal-backdrop';
      dishModal.setAttribute('role', 'dialog');
      dishModal.setAttribute('aria-modal', 'true');
      dishModal.innerHTML = ''
        + '<div class="modal-dialog modal-wide">'
        + '  <div class="modal-header">'
        + '    <h3 class="modal-title" id="dishModalTitle">Chi tiết đặc sản</h3>'
        + '    <button type="button" class="modal-close" data-close-modal="dishModal" aria-label="Đóng">&times;</button>'
        + '  </div>'
        + '  <div class="modal-body" id="dishModalBody"></div>'
        + '</div>';
      document.body.appendChild(dishModal);
    }

    if (!document.getElementById('accountModal')) {
      const accountModal = document.createElement('div');
      accountModal.id = 'accountModal';
      accountModal.className = 'modal-backdrop';
      accountModal.setAttribute('role', 'dialog');
      accountModal.setAttribute('aria-modal', 'true');
      accountModal.innerHTML = ''
        + '<div class="modal-dialog">'
        + '  <div class="modal-header">'
        + '    <h3 class="modal-title" id="accountModalTitle">Tài khoản Miền Ngon Vị Nam</h3>'
        + '    <button type="button" class="modal-close" data-close-modal="accountModal" aria-label="Đóng">&times;</button>'
        + '  </div>'
        + '  <div class="modal-body" id="accountModalBody"></div>'
        + '</div>';
      document.body.appendChild(accountModal);
    }

    document.addEventListener('click', function (e) {
      const closeBtn = e.target.closest('[data-close-modal]');
      if (closeBtn) {
        closeModal(closeBtn.getAttribute('data-close-modal'));
        return;
      }
      if (e.target.classList.contains('modal-backdrop')) {
        closeModal(e.target.id);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeModal('dishModal');
        closeModal('accountModal');
      }
    });
  }

  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) {
      return;
    }
    el.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) {
      return;
    }
    el.classList.remove('is-open');
    const anyOpen = document.querySelector('.modal-backdrop.is-open');
    if (!anyOpen) {
      document.body.style.overflow = '';
    }
  }

  function buildProductCardHtml(product, likedIds) {
    const isLiked = likedIds.indexOf(product.id) >= 0;
    return ''
      + '<article class="product-card reveal" data-id="' + escapeHtml(product.id) + '">'
      + '  <div class="card-media" data-open-dish="' + escapeHtml(product.id) + '">'
      + '    <img src="' + escapeHtml(product.image) + '" alt="' + escapeHtml(product.name) + '" onerror="handleImgError(this)">'
      + '    <span class="card-category">' + escapeHtml(product.category) + '</span>'
      + '  </div>'
      + '  <div class="card-body">'
      + '    <span class="card-province">' + escapeHtml(product.province) + '</span>'
      + '    <h3 class="card-title" data-open-dish="' + escapeHtml(product.id) + '">' + escapeHtml(product.name) + '</h3>'
      + '    <p class="card-desc">' + escapeHtml(product.shortDesc) + '</p>'
      + '    <div class="card-footer">'
      + '      <span class="card-price">' + formatVnd(product.price) + '</span>'
      + '      <div class="card-actions">'
      + '        <button type="button" class="like-btn' + (isLiked ? ' liked' : '') + '" data-like-id="' + escapeHtml(product.id) + '" aria-label="Thích món ăn">'
      + '          <span>' + (isLiked ? '&#9829;' : '&#9825;') + '</span>'
      + '          <span>' + (Number(product.likes) || 0) + '</span>'
      + '        </button>'
      + '        <button type="button" class="btn btn-secondary btn-sm" data-open-dish="' + escapeHtml(product.id) + '">Chi tiết</button>'
      + '      </div>'
      + '    </div>'
      + '  </div>'
      + '</article>';
  }

  function openDishModal(productId) {
    const products = ensureProducts();
    const product = products.find(function (item) {
      return item.id === productId;
    });
    if (!product) {
      return;
    }
    const likedIds = getLikedIds();
    const isLiked = likedIds.indexOf(product.id) >= 0;
    const modal = document.getElementById('dishModal');
    const titleEl = document.getElementById('dishModalTitle');
    const bodyEl = document.getElementById('dishModalBody');
    if (!modal || !titleEl || !bodyEl) {
      return;
    }
    modal.dataset.productId = product.id;
    titleEl.textContent = product.name;
    bodyEl.innerHTML = ''
      + '<div class="dish-modal-media">'
      + '  <img src="' + escapeHtml(product.image) + '" alt="' + escapeHtml(product.name) + '" onerror="handleImgError(this)">'
      + '</div>'
      + '<div class="dish-meta-row">'
      + '  <div class="dish-badges">'
      + '    <span class="badge">' + escapeHtml(product.category) + '</span>'
      + '    <span class="badge badge-neutral">' + escapeHtml(product.province) + '</span>'
      + '    <span class="badge badge-neutral">' + formatVnd(product.price) + '</span>'
      + '  </div>'
      + '  <button type="button" class="like-btn' + (isLiked ? ' liked' : '') + '" data-like-id="' + escapeHtml(product.id) + '">'
      + '    <span>' + (isLiked ? '&#9829;' : '&#9825;') + '</span>'
      + '    <span>' + (Number(product.likes) || 0) + ' yêu thích</span>'
      + '  </button>'
      + '</div>'
      + '<p>' + escapeHtml(product.shortDesc) + '</p>'
      + '<div class="dish-detail-block">'
      + '  <h4>Nguyên liệu đặc trưng</h4>'
      + '  <p>' + escapeHtml(product.ingredients) + '</p>'
      + '</div>'
      + '<div class="dish-detail-block">'
      + '  <h4>Câu chuyện ẩm thực</h4>'
      + '  <p>' + escapeHtml(product.story) + '</p>'
      + '</div>';
    openModal('dishModal');
  }

  function renderFeaturedProducts() {
    const grid = document.getElementById('featuredGrid');
    if (!grid) {
      return;
    }
    const products = ensureProducts().slice(0, 4);
    const likedIds = getLikedIds();
    grid.innerHTML = products.map(function (item) {
      return buildProductCardHtml(item, likedIds);
    }).join('');
    observeReveals(grid);
  }

  function getFilteredProducts() {
    const products = ensureProducts().slice();
    const keyword = state.search.trim().toLowerCase();
    const filtered = products.filter(function (item) {
      const matchCategory = state.category === 'Tất cả' || item.category === state.category;
      const matchSearch = !keyword
        || item.name.toLowerCase().indexOf(keyword) >= 0
        || item.province.toLowerCase().indexOf(keyword) >= 0;
      return matchCategory && matchSearch;
    });

    if (state.sort === 'price-asc') {
      filtered.sort(function (a, b) {
        return Number(a.price) - Number(b.price);
      });
    } else if (state.sort === 'price-desc') {
      filtered.sort(function (a, b) {
        return Number(b.price) - Number(a.price);
      });
    } else if (state.sort === 'likes-desc') {
      filtered.sort(function (a, b) {
        return (Number(b.likes) || 0) - (Number(a.likes) || 0);
      });
    }
    return filtered;
  }

  function renderProductsPageGrid() {
    const grid = document.getElementById('productsGrid');
    const countEl = document.getElementById('resultCount');
    if (!grid) {
      return;
    }
    const list = getFilteredProducts();
    const likedIds = getLikedIds();
    if (countEl) {
      countEl.textContent = 'Đang hiển thị ' + list.length + ' đặc sản';
    }
    if (list.length === 0) {
      grid.innerHTML = ''
        + '<div class="empty-state">'
        + '  <h3>Không tìm thấy đặc sản phù hợp</h3>'
        + '  <p>Hãy thử đổi từ khóa tìm kiếm hoặc chọn danh mục khác.</p>'
        + '</div>';
      return;
    }
    grid.innerHTML = list.map(function (item) {
      return buildProductCardHtml(item, likedIds);
    }).join('');
    observeReveals(grid);
  }

  function refreshProductViews() {
    renderFeaturedProducts();
    renderProductsPageGrid();
  }

  function initProductsInteractions() {
    const searchInput = document.getElementById('searchInput');
    const sortSelect = document.getElementById('sortSelect');
    const filterContainer = document.getElementById('categoryFilters');
    const resetBtn = document.getElementById('resetProductsBtn');

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        state.search = searchInput.value;
        renderProductsPageGrid();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', function () {
        state.sort = sortSelect.value;
        renderProductsPageGrid();
      });
    }

    if (filterContainer) {
      filterContainer.addEventListener('click', function (e) {
        const btn = e.target.closest('.filter-pill');
        if (!btn) {
          return;
        }
        const pills = filterContainer.querySelectorAll('.filter-pill');
        pills.forEach(function (pill) {
          pill.classList.remove('active');
        });
        btn.classList.add('active');
        state.category = btn.getAttribute('data-category');
        renderProductsPageGrid();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        writeStorage(STORAGE_KEYS.PRODUCTS, DEFAULT_PRODUCTS);
        writeStorage(STORAGE_KEYS.LIKED_IDS, []);
        state.search = '';
        state.category = 'Tất cả';
        state.sort = 'default';
        if (searchInput) {
          searchInput.value = '';
        }
        if (sortSelect) {
          sortSelect.value = 'default';
        }
        if (filterContainer) {
          const pills = filterContainer.querySelectorAll('.filter-pill');
          pills.forEach(function (pill) {
            pill.classList.toggle('active', pill.getAttribute('data-category') === 'Tất cả');
          });
        }
        renderProductsPageGrid();
        showToast('Đã khôi phục 6 đặc sản mặc định.', 'success');
      });
    }

  }

  function initGlobalCardDelegation() {
    document.addEventListener('click', function (e) {
      const likeBtn = e.target.closest('[data-like-id]');
      if (likeBtn) {
        e.stopPropagation();
        toggleLike(likeBtn.getAttribute('data-like-id'));
        return;
      }
      const openBtn = e.target.closest('[data-open-dish]');
      if (openBtn) {
        openDishModal(openBtn.getAttribute('data-open-dish'));
      }
    });
  }

  function renderFeedbacks() {
    const listEl = document.getElementById('feedbackList');
    const countEl = document.getElementById('feedbackCount');
    if (!listEl) {
      return;
    }
    const feedbacks = readStorage(STORAGE_KEYS.FEEDBACKS, []);
    if (countEl) {
      countEl.textContent = feedbacks.length + ' góp ý';
    }
    if (!Array.isArray(feedbacks) || feedbacks.length === 0) {
      listEl.innerHTML = ''
        + '<div class="empty-state">'
        + '  <h3>Chưa có góp ý nào</h3>'
        + '  <p>Hãy là người đầu tiên chia sẻ cảm nhận hoặc đề xuất đặc sản Miền Nam.</p>'
        + '</div>';
      return;
    }
    listEl.innerHTML = feedbacks.map(function (fb) {
      return ''
        + '<article class="feedback-item">'
        + '  <div class="feedback-head">'
        + '    <div class="feedback-author">'
        + '      <strong>' + escapeHtml(fb.name) + '</strong>'
        + '      <span>' + escapeHtml(fb.email) + '</span>'
        + '    </div>'
        + '    <span class="feedback-topic">' + escapeHtml(fb.topic) + '</span>'
        + '  </div>'
        + '  <p class="feedback-message">' + escapeHtml(fb.message) + '</p>'
        + '  <span class="feedback-time">Gửi lúc: ' + escapeHtml(fb.createdAt) + '</span>'
        + '</article>';
    }).join('');
  }

  function initContactPage() {
    const form = document.getElementById('contactForm');
    if (!form) {
      return;
    }
    renderFeedbacks();

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('contactName').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      const topic = document.getElementById('contactTopic').value.trim();
      const message = document.getElementById('contactMessage').value.trim();

      let valid = true;

      if (!name) {
        setFieldError('contactName', 'errContactName', 'Vui lòng nhập họ và tên.');
        valid = false;
      } else {
        setFieldError('contactName', 'errContactName', '');
      }

      if (!email) {
        setFieldError('contactEmail', 'errContactEmail', 'Vui lòng nhập địa chỉ email.');
        valid = false;
      } else if (!isValidEmail(email)) {
        setFieldError('contactEmail', 'errContactEmail', 'Địa chỉ email không đúng định dạng.');
        valid = false;
      } else {
        setFieldError('contactEmail', 'errContactEmail', '');
      }

      if (!topic) {
        setFieldError('contactTopic', 'errContactTopic', 'Vui lòng chọn chủ đề góp ý.');
        valid = false;
      } else {
        setFieldError('contactTopic', 'errContactTopic', '');
      }

      if (message.length < 10) {
        setFieldError('contactMessage', 'errContactMessage', 'Nội dung góp ý cần tối thiểu 10 ký tự.');
        valid = false;
      } else {
        setFieldError('contactMessage', 'errContactMessage', '');
      }

      if (!valid) {
        return;
      }

      const feedbacks = readStorage(STORAGE_KEYS.FEEDBACKS, []);
      const now = new Date();
      const formattedTime = now.toLocaleString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      });

      feedbacks.unshift({
        id: 'fb-' + Date.now(),
        name: name,
        email: email,
        topic: topic,
        message: message,
        createdAt: formattedTime
      });

      writeStorage(STORAGE_KEYS.FEEDBACKS, feedbacks);
      form.reset();
      renderFeedbacks();
      showToast('Cảm ơn bạn! Góp ý đã được ghi nhận.', 'success');
    });
  }

  function getUsers() {
    const users = readStorage(STORAGE_KEYS.USERS, []);
    return Array.isArray(users) ? users : [];
  }

  function getCurrentUser() {
    return readStorage(STORAGE_KEYS.CURRENT_USER, null);
  }

  function updateHeaderAccountUI() {
    const trigger = document.getElementById('accountTrigger');
    const avatar = document.getElementById('headerAvatar');
    const label = document.getElementById('headerAccountLabel');
    if (!trigger || !avatar || !label) {
      return;
    }
    const user = getCurrentUser();
    if (user) {
      trigger.classList.add('logged-in');
      avatar.textContent = (user.username || 'U').charAt(0).toUpperCase();
      label.textContent = user.username;
    } else {
      trigger.classList.remove('logged-in');
      avatar.textContent = '?';
      label.textContent = 'Tài khoản';
    }
  }

  function renderAccountModal() {
    const titleEl = document.getElementById('accountModalTitle');
    const bodyEl = document.getElementById('accountModalBody');
    if (!titleEl || !bodyEl) {
      return;
    }
    const user = getCurrentUser();

    if (user) {
      titleEl.textContent = 'Quản lý tài khoản';
      bodyEl.innerHTML = ''
        + '<div class="account-summary">'
        + '  <div class="account-summary-info">'
        + '    <div class="account-avatar-lg">' + escapeHtml((user.username || 'U').charAt(0).toUpperCase()) + '</div>'
        + '    <div>'
        + '      <strong>' + escapeHtml(user.username) + '</strong>'
        + '      <span>' + escapeHtml(user.email) + '</span>'
        + '    </div>'
        + '  </div>'
        + '  <button type="button" id="logoutBtn" class="btn btn-danger btn-sm">Đăng xuất</button>'
        + '</div>'
        + '<h4 style="margin-bottom: 14px; font-size: 1rem;">Đổi mật khẩu</h4>'
        + '<form id="changePasswordForm" novalidate>'
        + '  <div class="form-group">'
        + '    <label class="form-label" for="oldPassword">Mật khẩu hiện tại</label>'
        + '    <input type="password" id="oldPassword" class="form-input" placeholder="Nhập mật khẩu cũ">'
        + '    <span class="error-msg" id="errOldPassword"></span>'
        + '  </div>'
        + '  <div class="form-group">'
        + '    <label class="form-label" for="newPassword">Mật khẩu mới</label>'
        + '    <input type="password" id="newPassword" class="form-input" placeholder="Tối thiểu 6 ký tự">'
        + '    <span class="error-msg" id="errNewPassword"></span>'
        + '  </div>'
        + '  <div class="form-group">'
        + '    <label class="form-label" for="confirmNewPassword">Xác nhận mật khẩu mới</label>'
        + '    <input type="password" id="confirmNewPassword" class="form-input" placeholder="Nhập lại mật khẩu mới">'
        + '    <span class="error-msg" id="errConfirmNewPassword"></span>'
        + '  </div>'
        + '  <button type="submit" class="btn btn-primary" style="width: 100%;">Cập nhật mật khẩu</button>'
        + '</form>';
      bindLoggedInAccountEvents();
      return;
    }

    titleEl.textContent = state.authTab === 'register' ? 'Đăng ký tài khoản' : 'Đăng nhập Miền Ngon Vị Nam';
    bodyEl.innerHTML = ''
      + '<div class="auth-tabs">'
      + '  <button type="button" class="auth-tab' + (state.authTab === 'login' ? ' active' : '') + '" data-auth-tab="login">Đăng nhập</button>'
      + '  <button type="button" class="auth-tab' + (state.authTab === 'register' ? ' active' : '') + '" data-auth-tab="register">Đăng ký</button>'
      + '</div>'
      + (state.authTab === 'login' ? buildLoginFormHtml() : buildRegisterFormHtml());
    bindGuestAccountEvents();
  }

  function buildLoginFormHtml() {
    return ''
      + '<form id="loginForm" novalidate>'
      + '  <div class="form-group">'
      + '    <label class="form-label" for="loginIdentifier">Email hoặc tên đăng nhập</label>'
      + '    <input type="text" id="loginIdentifier" class="form-input" placeholder="Nhập email hoặc tên đăng nhập">'
      + '    <span class="error-msg" id="errLoginIdentifier"></span>'
      + '  </div>'
      + '  <div class="form-group">'
      + '    <label class="form-label" for="loginPassword">Mật khẩu</label>'
      + '    <input type="password" id="loginPassword" class="form-input" placeholder="Nhập mật khẩu">'
      + '    <span class="error-msg" id="errLoginPassword"></span>'
      + '  </div>'
      + '  <button type="submit" class="btn btn-primary" style="width: 100%;">Đăng nhập</button>'
      + '</form>';
  }

  function buildRegisterFormHtml() {
    return ''
      + '<form id="registerForm" novalidate>'
      + '  <div class="form-group">'
      + '    <label class="form-label" for="regUsername">Tên đăng nhập</label>'
      + '    <input type="text" id="regUsername" class="form-input" placeholder="Ví dụ: minhthu99">'
      + '    <span class="error-msg" id="errRegUsername"></span>'
      + '  </div>'
      + '  <div class="form-group">'
      + '    <label class="form-label" for="regEmail">Email</label>'
      + '    <input type="email" id="regEmail" class="form-input" placeholder="ban@example.com">'
      + '    <span class="error-msg" id="errRegEmail"></span>'
      + '  </div>'
      + '  <div class="form-group">'
      + '    <label class="form-label" for="regPassword">Mật khẩu</label>'
      + '    <input type="password" id="regPassword" class="form-input" placeholder="Tối thiểu 6 ký tự">'
      + '    <span class="error-msg" id="errRegPassword"></span>'
      + '  </div>'
      + '  <div class="form-group">'
      + '    <label class="form-label" for="regConfirm">Xác nhận mật khẩu</label>'
      + '    <input type="password" id="regConfirm" class="form-input" placeholder="Nhập lại mật khẩu">'
      + '    <span class="error-msg" id="errRegConfirm"></span>'
      + '  </div>'
      + '  <button type="submit" class="btn btn-primary" style="width: 100%;">Tạo tài khoản</button>'
      + '</form>';
  }

  function bindGuestAccountEvents() {
    const tabs = document.querySelectorAll('[data-auth-tab]');
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        state.authTab = tab.getAttribute('data-auth-tab');
        renderAccountModal();
      });
    });

    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
      loginForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const identifier = document.getElementById('loginIdentifier').value.trim();
        const password = document.getElementById('loginPassword').value;
        let valid = true;

        if (!identifier) {
          setFieldError('loginIdentifier', 'errLoginIdentifier', 'Vui lòng nhập email hoặc tên đăng nhập.');
          valid = false;
        } else {
          setFieldError('loginIdentifier', 'errLoginIdentifier', '');
        }

        if (!password) {
          setFieldError('loginPassword', 'errLoginPassword', 'Vui lòng nhập mật khẩu.');
          valid = false;
        } else {
          setFieldError('loginPassword', 'errLoginPassword', '');
        }

        if (!valid) {
          return;
        }

        const users = getUsers();
        const lowerId = identifier.toLowerCase();
        const matched = users.find(function (u) {
          return u.email.toLowerCase() === lowerId || u.username.toLowerCase() === lowerId;
        });

        if (!matched) {
          setFieldError('loginIdentifier', 'errLoginIdentifier', 'Không tìm thấy tài khoản tương ứng.');
          return;
        }

        if (matched.password !== password) {
          setFieldError('loginPassword', 'errLoginPassword', 'Mật khẩu không chính xác.');
          return;
        }

        writeStorage(STORAGE_KEYS.CURRENT_USER, {
          username: matched.username,
          email: matched.email
        });
        updateHeaderAccountUI();
        closeModal('accountModal');
        showToast('Chào mừng ' + matched.username + ' quay trở lại!', 'success');
      });
    }

    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
      registerForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const username = document.getElementById('regUsername').value.trim();
        const email = document.getElementById('regEmail').value.trim();
        const password = document.getElementById('regPassword').value;
        const confirm = document.getElementById('regConfirm').value;

        const users = getUsers();
        let valid = true;

        if (username.length < 3) {
          setFieldError('regUsername', 'errRegUsername', 'Tên đăng nhập cần tối thiểu 3 ký tự.');
          valid = false;
        } else if (users.some(function (u) { return u.username.toLowerCase() === username.toLowerCase(); })) {
          setFieldError('regUsername', 'errRegUsername', 'Tên đăng nhập đã được sử dụng.');
          valid = false;
        } else {
          setFieldError('regUsername', 'errRegUsername', '');
        }

        if (!email) {
          setFieldError('regEmail', 'errRegEmail', 'Vui lòng nhập email.');
          valid = false;
        } else if (!isValidEmail(email)) {
          setFieldError('regEmail', 'errRegEmail', 'Email không đúng định dạng.');
          valid = false;
        } else if (users.some(function (u) { return u.email.toLowerCase() === email.toLowerCase(); })) {
          setFieldError('regEmail', 'errRegEmail', 'Email này đã được đăng ký.');
          valid = false;
        } else {
          setFieldError('regEmail', 'errRegEmail', '');
        }

        if (password.length < 6) {
          setFieldError('regPassword', 'errRegPassword', 'Mật khẩu phải có tối thiểu 6 ký tự.');
          valid = false;
        } else {
          setFieldError('regPassword', 'errRegPassword', '');
        }

        if (!confirm) {
          setFieldError('regConfirm', 'errRegConfirm', 'Vui lòng xác nhận lại mật khẩu.');
          valid = false;
        } else if (confirm !== password) {
          setFieldError('regConfirm', 'errRegConfirm', 'Xác nhận mật khẩu không khớp.');
          valid = false;
        } else {
          setFieldError('regConfirm', 'errRegConfirm', '');
        }

        if (!valid) {
          return;
        }

        users.push({
          username: username,
          email: email,
          password: password
        });
        writeStorage(STORAGE_KEYS.USERS, users);
        writeStorage(STORAGE_KEYS.CURRENT_USER, {
          username: username,
          email: email
        });
        updateHeaderAccountUI();
        closeModal('accountModal');
        showToast('Đăng ký thành công! Bạn đã đăng nhập.', 'success');
      });
    }
  }

  function bindLoggedInAccountEvents() {
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', function () {
        localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
        updateHeaderAccountUI();
        state.authTab = 'login';
        closeModal('accountModal');
        showToast('Bạn đã đăng xuất khỏi tài khoản.', 'success');
      });
    }

    const changeForm = document.getElementById('changePasswordForm');
    if (changeForm) {
      changeForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const oldPassword = document.getElementById('oldPassword').value;
        const newPassword = document.getElementById('newPassword').value;
        const confirmNew = document.getElementById('confirmNewPassword').value;

        const currentUser = getCurrentUser();
        const users = getUsers();
        const userIndex = users.findIndex(function (u) {
          return currentUser && u.email.toLowerCase() === currentUser.email.toLowerCase();
        });

        let valid = true;

        if (!oldPassword) {
          setFieldError('oldPassword', 'errOldPassword', 'Vui lòng nhập mật khẩu hiện tại.');
          valid = false;
        } else if (userIndex < 0 || users[userIndex].password !== oldPassword) {
          setFieldError('oldPassword', 'errOldPassword', 'Mật khẩu hiện tại không đúng.');
          valid = false;
        } else {
          setFieldError('oldPassword', 'errOldPassword', '');
        }

        if (newPassword.length < 6) {
          setFieldError('newPassword', 'errNewPassword', 'Mật khẩu mới phải có tối thiểu 6 ký tự.');
          valid = false;
        } else {
          setFieldError('newPassword', 'errNewPassword', '');
        }

        if (!confirmNew) {
          setFieldError('confirmNewPassword', 'errConfirmNewPassword', 'Vui lòng xác nhận mật khẩu mới.');
          valid = false;
        } else if (confirmNew !== newPassword) {
          setFieldError('confirmNewPassword', 'errConfirmNewPassword', 'Xác nhận mật khẩu mới không khớp.');
          valid = false;
        } else {
          setFieldError('confirmNewPassword', 'errConfirmNewPassword', '');
        }

        if (!valid) {
          return;
        }

        users[userIndex].password = newPassword;
        writeStorage(STORAGE_KEYS.USERS, users);
        changeForm.reset();
        closeModal('accountModal');
        showToast('Đổi mật khẩu thành công!', 'success');
      });
    }
  }

  function initHeaderControls() {
    const accountTrigger = document.getElementById('accountTrigger');
    if (accountTrigger) {
      accountTrigger.addEventListener('click', function () {
        renderAccountModal();
        openModal('accountModal');
      });
    }

    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navMenu = document.getElementById('navMenu');
    if (hamburgerBtn && navMenu) {
      hamburgerBtn.addEventListener('click', function () {
        const isOpen = navMenu.classList.toggle('is-open');
        hamburgerBtn.classList.toggle('is-open', isOpen);
        hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
      });

      navMenu.addEventListener('click', function (e) {
        if (e.target.classList.contains('nav-link')) {
          navMenu.classList.remove('is-open');
          hamburgerBtn.classList.remove('is-open');
          hamburgerBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }
  }

  let revealObserver = null;

  function observeReveals(root) {
    const scope = root || document;
    const targets = scope.querySelectorAll('.reveal');
    if (!targets.length) {
      return;
    }
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof IntersectionObserver === 'undefined') {
      targets.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
    }
    targets.forEach(function (el) {
      if (!el.classList.contains('is-visible')) {
        revealObserver.observe(el);
      }
    });
  }

  function animateCounter(el) {
    const target = Number(el.getAttribute('data-target')) || 0;
    const suffix = el.getAttribute('data-suffix') || '';
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      el.textContent = target + suffix;
      return;
    }
    const duration = 1100;
    const startTime = performance.now();
    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      el.textContent = current + suffix;
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }
    requestAnimationFrame(step);
  }

  function initCounters() {
    const counters = document.querySelectorAll('.stat-number[data-target]');
    if (!counters.length) {
      return;
    }
    if (typeof IntersectionObserver === 'undefined') {
      counters.forEach(animateCounter);
      return;
    }
    const counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.35 });

    counters.forEach(function (el) {
      counterObserver.observe(el);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    ensureProducts();
    injectGlobalOverlays();
    updateHeaderAccountUI();
    initHeaderControls();
    initGlobalCardDelegation();
    observeReveals(document);

    const page = document.body.getAttribute('data-page');
    if (page === 'home') {
      renderFeaturedProducts();
    } else if (page === 'products') {
      renderProductsPageGrid();
      initProductsInteractions();
    } else if (page === 'about') {
      initCounters();
    } else if (page === 'contact') {
      initContactPage();
    }
  });
})();
