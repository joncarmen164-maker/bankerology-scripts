<style>
  #bk-exit-backdrop {
    display: none;
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.52);
    z-index: 999999;
    align-items: center;
    justify-content: center;
  }
  #bk-exit-backdrop.bk-open { display: flex; }
  #bk-exit-modal {
    background: #fff;
    border-radius: 12px;
    width: 94%;
    max-width: 540px;
    max-height: 88vh;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    box-shadow: 0 20px 60px rgba(0,0,0,0.28);
  }
  #bk-exit-header {
    padding: 16px 20px 14px;
    border-bottom: 1px solid #e5e7eb;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    flex-shrink: 0;
    background: #fff;
  }
  .bk-title {
    font-family: sans-serif;
    font-size: 16px;
    font-weight: 600;
    color: #111;
    margin: 0 0 3px;
  }
  .bk-sub {
    font-family: sans-serif;
    font-size: 13px;
    color: #666;
    margin: 0;
  }
  #bk-exit-close {
    width: 30px;
    height: 30px;
    min-width: 30px;
    border-radius: 50%;
    border: none;
    background: #f3f4f6;
    color: #555;
    cursor: pointer;
    font-size: 18px;
    line-height: 30px;
    text-align: center;
    padding: 0;
    margin-left: 12px;
  }
  #bk-exit-close:hover { background: #e5e7eb; }
  #bk-exit-body {
    padding: 20px;
    overflow-y: auto;
    flex: 1;
    -webkit-overflow-scrolling: touch;
  }
  #qsExitWidgetContainer { min-height: 250px; width: 100%; }
  @media (max-width: 480px) {
    #bk-exit-modal { max-height: 92vh; border-radius: 10px; }
    #bk-exit-body { padding: 14px; }
  }
</style>

<script src="https://cdn.jsdelivr.net/gh/YOURGITHUBUSERNAME/bankerology-scripts@main/exitpop.js"></script>
