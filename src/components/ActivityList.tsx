type ActivityProps = {
    activities: string[];
   };
   function ActivityList({ activities }: ActivityProps) {
    return <p><strong>Activities: </strong>{activities} </p>;
   }
   export default ActivityList;