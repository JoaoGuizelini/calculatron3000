<script lang="ts">
    export let value: string = '1111'

</script>

<div class="display">
    <span>{value}</span>
</div>

<style>
    .display {
        display: flex;
        border: 3px solid green;
        width: 96%;
        height: 50px;
        color: goldenrod;
        font-size: 30px;
        justify-content: flex-end;
        overflow: hidden;
    }
</style>