const files = import.meta.glob('./Color_Base/*/*.css', { query: '?raw', import: 'default', eager: true });
const order = ["Light_Gray","Dark_Gray","Primary","Purple","Pink","Secondary","Error","Warning","Success","Eerie_Black","Base"];

export default order.map((f) => files['./Color_Base/' + f + '/' + f + '.css']).join('\n');
