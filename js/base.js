
    // ─────────────────────────────────────────
    // ESTADO GLOBAL
    // Guarda qual card/botão está sendo arquivado
    // enquanto o modal está aberto.
    // ─────────────────────────────────────────
    let pendingCard   = null; // referência ao .base-card
    let pendingButton = null; // referência ao btn-archive clicado

    // ─────────────────────────────────────────
    // openModal(baseName, btn)
    // Abre o modal de confirmação e registra
    // qual card será arquivado ao confirmar.
    // ─────────────────────────────────────────

    // pendingCard   = btn.closest('.base-card'); // sobe até o card pai
    //   pendingButton = btn;

    //   // Atualiza o texto do modal com o nome da base
    //   document.getElementById('modalText').textContent =
    //     `Tem certeza que deseja arquivar "${baseName}"? Ela ficará visível na seção de arquivadas e poderá ser restaurada.`;

    //   document.getElementById('modalOverlay').classList.add('visible');
    function openModal(baseName, btn) {
      console.log('Abrindo modal para arquivar:', baseName);
    }

    // ─────────────────────────────────────────
    // closeModal()
    // Fecha o modal e limpa o estado pendente.
    // ─────────────────────────────────────────
    function closeModal() {
      document.getElementById('modalOverlay').classList.remove('visible');
      pendingCard   = null;
      pendingButton = null;
    }

    // ─────────────────────────────────────────
    // handleOverlayClick(event)
    // Fecha o modal se o clique foi no fundo escuro
    // e não dentro do .modal-box.
    // ─────────────────────────────────────────
    function handleOverlayClick(event) {
      if (event.target === document.getElementById('modalOverlay')) {
        closeModal();
      }
    }

    // ─────────────────────────────────────────
    // confirmArchive()
    // Executado quando o usuário confirma o arquivamento:
    // 1. Move o card para a seção de arquivadas
    // 2. Adiciona classe .archived (visual apagado)
    // 3. Troca o botão "Arquivar" por "Restaurar"
    // 4. Atualiza o badge de contagem
    // 5. Abre automaticamente a seção arquivadas
    // ─────────────────────────────────────────
    function confirmArchive() {
      if (!pendingCard) return;

      const card = pendingCard;

      // Marca o card como arquivado (estilo apagado)
      card.classList.add('archived');

      // Substitui o botão Arquivar pelo Restaurar
      const footer = card.querySelector('.card-footer');
      footer.innerHTML = `
        <button class="btn-archive" style="color:#16a34a;border-color:#bbf7d0;background:#f0fdf4;"
          onclick="restoreCard(this)">
          <svg viewBox="0 0 24 24" style="stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;width:13px;height:13px;">
            <path d="M3 12l9-9 9 9"/><path d="M9 21V12h6v9"/>
          </svg>
          Restaurar
        </button>`;

      // Move o card para o grid de arquivadas
      const archivedContent = document.getElementById('archivedContent');
      archivedContent.appendChild(card);

      // Atualiza o badge com a nova contagem
      updateArchivedBadge();

      // Abre a seção automaticamente para o usuário ver onde foi
      const toggle = document.getElementById('archivedToggle');
      if (!toggle.classList.contains('open')) {
        toggleArchived();
      }

      closeModal();
    }

    // ─────────────────────────────────────────
    // restoreCard(btn)
    // Restaura um card arquivado de volta ao grid ativo.
    // ─────────────────────────────────────────
    function restoreCard(btn) {
      const card = btn.closest('.base-card');
      card.classList.remove('archived');

      // Restaura o botão Arquivar original
      const footer = card.querySelector('.card-footer');
      const name   = card.querySelector('h3').textContent;
      footer.innerHTML = `
        <button class="btn-archive" onclick="openModal('${name}', this)">
          <svg viewBox="0 0 24 24"><path d="M21 8v13H3V8"/><path d="M23 3H1v5h22V3z"/><path d="M10 12h4"/></svg>
          Arquivar
        </button>`;

      // Move de volta para o grid principal
      document.querySelector('.bases-grid').appendChild(card);
      updateArchivedBadge();
    }

    // ─────────────────────────────────────────
    // toggleArchived()
    // Abre ou fecha a seção de arquivadas e
    // rotaciona a seta do toggle via classe .open.
    // ─────────────────────────────────────────
    function toggleArchived() {
      const toggle  = document.getElementById('archivedToggle');
      const content = document.getElementById('archivedContent');
      toggle.classList.toggle('open');
      content.classList.toggle('visible');
    }

    // ─────────────────────────────────────────
    // updateArchivedBadge()
    // Conta os cards dentro do grid arquivado
    // e atualiza o número no badge.
    // ─────────────────────────────────────────
    function updateArchivedBadge() {
      const count = document.getElementById('archivedContent').querySelectorAll('.base-card').length;
      document.getElementById('archivedBadge').textContent = count;
    }
