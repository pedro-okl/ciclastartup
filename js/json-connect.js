fetch('../json/team.json')
  .then(response => response.json())
  .then(team => {
    const container = document.getElementById('team-container');

    team.forEach(dev => {
      const card = document.createElement('div');
      card.classList.add('card');

      card.innerHTML = `
      <h4><i class="${dev.icone}"></i> ${dev.cargo}</h4>
        <img src="${dev.imagem}" alt="${dev.nome}">
        <div class="card-content">
          <h3>${dev.nome}</h3>
          <p>"${dev.descricao}"</p>
        </div>
      `;

      container.appendChild(card);
    });
  })
  .catch(error => console.error('Erro ao carregar JSON:', error));