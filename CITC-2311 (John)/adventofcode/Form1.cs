namespace adventofcode
{
    public partial class Form1 : Form
    {
        public Form1()
        {
            InitializeComponent();
        }

        private void submitBtn_Click(object sender, EventArgs e)
        {
            string input = inputBox.Text;
            string[] ids = input.Split(new[] { Environment.NewLine }, StringSplitOptions.None);

            var top3Duplicates = ids
                .GroupBy(x => x)
                .Where(g => g.Count() > 1)
                .OrderByDescending(g => g.Count())
                .ThenBy(g => g.Key)
                .Take(3)
                .Select(g => long.Parse(g.Key))
                .Aggregate(1L, (acc, val) => acc * val);
            int outputAmt = (int)top3Duplicates;
            outputBox.Text = outputAmt.ToString();
        }


    }
}
