// Переключение табов на странице услуг
document.addEventListener('DOMContentLoaded', function() {
  const tabs = document.querySelectorAll('.services-tab');
  const tabContents = document.querySelectorAll('.services-tab-content');

  tabs.forEach(tab => {
    tab.addEventListener('click', function() {
      const targetTab = this.getAttribute('data-tab');

      // Убираем активный класс у всех табов
      tabs.forEach(t => t.classList.remove('active'));
      // Добавляем активный класс к нажатому табу
      this.classList.add('active');

      // Скрываем все контенты табов
      tabContents.forEach(content => content.classList.remove('active'));
      // Показываем нужный контент
      document.getElementById('tab' + targetTab.charAt(0).toUpperCase() + targetTab.slice(1)).classList.add('active');
    });
  });
});
