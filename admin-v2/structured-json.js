/* Preserve structured values (including mixed tables and nested arrays). */
(function(){
  const plain=v=>v&&typeof v.toJS==='function'?v.toJS():v;
  const shape=v=>Array.isArray(v)?'array':v===null?'null':typeof v;
  const pretty=v=>JSON.stringify(plain(v),null,2)??'';
  const Control=createClass({
    getInitialState(){return {draft:pretty(this.props.value),kind:shape(plain(this.props.value)),error:''};},
    isValid(){return this.state.error?{error:{message:this.state.error}}:true;},
    render(){return h('div',{},h('textarea',{id:this.props.forID,className:this.props.classNameWrapper,style:{width:'100%',minHeight:'160px',direction:'ltr',fontFamily:'monospace'},value:this.state.draft,onChange:e=>{
      const draft=e.target.value;try{const v=JSON.parse(draft);if(shape(v)!==this.state.kind)throw Error('نوع البيانات لا يطابق الأصل');this.setState({draft,error:''});this.props.onChange(v);}catch(err){this.setState({draft,error:'JSON غير صالح أو نوع البيانات غير مطابق'});}
    }}),this.state.error?h('p',{role:'alert'},this.state.error):null);}
  });
  CMS.registerWidget('structured_json',Control);
})();