function e(e){return`
    <div class="scene-heading"><h1>${r(e)}</h1><p>宿主页 · 真几何 · 精简检查器</p></div>
    <section>
      <h2>方案阶段</h2>
      <div class="segmented" role="group" aria-label="方案阶段">
        <button type="button" data-host-existing="false" class="active" aria-pressed="true">新宅</button>
        <button type="button" data-host-existing="true" aria-pressed="false">老宅</button>
      </div>
      <button type="button" class="secondary-button" data-open-dimensions-host>打开尺寸设置</button>
      <p class="micro">尺寸／落位改完点「应用」后，点下方「重建场地」刷新三维。</p>
      <button type="button" class="primary-button" id="host-rebuild-site">重建场地</button>
    </section>
    <section>
      <h2>模型显示</h2>
      <label class="toggle-row"><span>屋顶</span><input type="checkbox" id="host-toggle-roof" checked/><span class="switch" aria-hidden="true"></span></label>
      <label class="toggle-row"><span>展开示意</span><input type="checkbox" id="host-toggle-explode"/><span class="switch" aria-hidden="true"></span></label>
      <label class="toggle-row"><span>周边环境</span><input type="checkbox" id="host-toggle-context" checked/><span class="switch" aria-hidden="true"></span></label>
      <label class="toggle-row"><span>西侧邻房</span><input type="checkbox" id="host-toggle-west-neighbors" checked/><span class="switch" aria-hidden="true"></span></label>
      <label class="toggle-row"><span>宅基地范围</span><input type="checkbox" id="host-toggle-plot"/><span class="switch" aria-hidden="true"></span></label>
    </section>
    <section>
      <h2>完整能力</h2>
      <p class="micro">版本存盘／完整落位编辑用默认整包；精简宿主页仅 <a href="?scheme=villa-5bay&amp;hostPages=1">?hostPages=1</a>。</p>
    </section>`}function t(e){return{existing:e.querySelector(`[data-host-existing="true"]`)?.classList.contains(`active`)??!1,roof:e.querySelector(`#host-toggle-roof`)?.checked??!0,explode:e.querySelector(`#host-toggle-explode`)?.checked??!1,context:e.querySelector(`#host-toggle-context`)?.checked??!0,westNeighbors:e.querySelector(`#host-toggle-west-neighbors`)?.checked??!0,plot:e.querySelector(`#host-toggle-plot`)?.checked??!1}}function n(e,n){e.querySelectorAll(`[data-host-existing]`).forEach(t=>{t.addEventListener(`click`,()=>{let r=t.dataset.hostExisting===`true`;e.querySelectorAll(`[data-host-existing]`).forEach(e=>{let t=e.dataset.hostExisting===String(r);e.classList.toggle(`active`,t),e.setAttribute(`aria-pressed`,String(t))}),n.onExistingChange(r)})}),e.querySelector(`#host-rebuild-site`)?.addEventListener(`click`,()=>n.onRebuild()),e.querySelector(`[data-open-dimensions-host]`)?.addEventListener(`click`,()=>n.onOpenDimensions());for(let r of[`host-toggle-roof`,`host-toggle-explode`,`host-toggle-context`,`host-toggle-west-neighbors`,`host-toggle-plot`])e.querySelector(`#${r}`)?.addEventListener(`change`,()=>{n.onToggle(t(e))})}function r(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/"/g,`&quot;`)}export{n as bindDuplexInspectorChrome,e as duplexSiteInspectorHtml,t as readDuplexInspectorState};