import axios from 'axios';

const AddToCart = ({ item }) => {
  const onClick = async (event) => {
    // Prevent clicking item
    event.stopPropagation();
    
    const item_id = item.get('id');
    const variant_item_id = item.get('selected_variant_id');
    
    // Send events
    
    await item.analytics.sendEvent('add-to-cart', { item_id, variant_item_id, quantity: 1, rid: item.meta.toJS().rid });
    await item.analytics.sendEvent('click-item', { item_id, variant_item_id, rid: item.meta.toJS().rid });

    window.location.href = `/cart.php?action=add&product_id=${item_id}`;

  }
  return(
    <button className='YOUR CSS CLASS' onClick={onClick}>
      Add to cart
    </button>
  )
};
export default AddToCart;
$(document).ready(function(){
    $("a").on("click", function(event){
        if(this,hash !== ""){
            event.preventDefault();
             
            var hash = this.hash;
            $("html,body").animate(
                {
                    scrollTop: $(hash).offset().top,
                },
                800,
                function(){
                    window.location.hash = hash;

                }
            );
        }
    });
});


$(".menu-items a").click(function(){
    $("#checkbox").prop("checked",false);

});
