function e(e){return`
    <div class="scene-heading"><h1>${r(e)}</h1><p>宿主页 · 真几何 · 精简检查器</p></div>
    <section>
      <h2>方案阶段</h2>
      <div class="segmented" role="group" aria-label="方案阶段">
        <button type="button" data-host-existing="false" class="active" aria-pressed="true">新宅</button>
        <button type="button" data-host-existing="true" aria-pressed="false">老宅</button>
      </div>
      <button type="button" class="secondary-button" data-open-dimensions-host>打开尺寸设置</button>
      <p class="micro">尺寸改完点「应用」后，点下方「重建场地」刷新三维。</p>
      <button type="button" class="primary-button" id="host-rebuild-site">重建场地</button>
    </section>
    <section>
      <h2>模型显示</h2>
      <label class="toggle-row"><span>屋顶</span><input type="checkbox" id="host-toggle-roof" checked/><span class="switch" aria-hidden="true"></span></label>
      <label class="toggle-row"><span>展开示意</span><input type="checkbox" id="host-toggle-explode"/><span class="switch" aria-hidden="true"></span></label>
      <label class="toggle-row"><span>周边环境</span><input type="checkbox" id="host-toggle-context" checked/><span class="switch" aria-hidden="true"></span></label>
    </section>
    <section>
      <h2>完整能力</h2>
      <p class="micro">日照／设计沟通／资料校核在切到对应页签时临时载入完整包；也可 <a href="?scheme=villa-3bay&amp;mount=1">?mount=1</a> 全程整包。</p>
    </section>`}function t(e){return{existing:e.querySelector(`[data-host-existing="true"]`)?.classList.contains(`active`)??!1,roof:e.querySelector(`#host-toggle-roof`)?.checked??!0,explode:e.querySelector(`#host-toggle-explode`)?.checked??!1,context:e.querySelector(`#host-toggle-context`)?.checked??!0}}function n(e,n){e.querySelectorAll(`[data-host-existing]`).forEach(t=>{t.addEventListener(`click`,()=>{let r=t.dataset.hostExisting===`true`;e.querySelectorAll(`[data-host-existing]`).forEach(e=>{let t=e.dataset.hostExisting===String(r);e.classList.toggle(`active`,t),e.setAttribute(`aria-pressed`,String(t))}),n.onExistingChange(r)})}),e.querySelector(`#host-rebuild-site`)?.addEventListener(`click`,()=>n.onRebuild()),e.querySelector(`[data-open-dimensions-host]`)?.addEventListener(`click`,()=>n.onOpenDimensions());for(let r of[`host-toggle-roof`,`host-toggle-explode`,`host-toggle-context`])e.querySelector(`#${r}`)?.addEventListener(`change`,()=>{n.onToggle(t(e))})}function r(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/"/g,`&quot;`)}export{e as anhuaSiteInspectorHtml,n as bindAnhuaInspectorChrome,t as readAnhuaInspectorState};