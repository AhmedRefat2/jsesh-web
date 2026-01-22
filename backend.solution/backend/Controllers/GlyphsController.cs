using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace backend.Controllers
{
    [Route("api/glyphs")]
    [ApiController]
    public class GlyphsController : ControllerBase
    {

        private readonly string _glyphPath;
        public GlyphsController()
        {
            _glyphPath = Path.Combine(Directory.GetCurrentDirectory(),"Glyphs");
        }

        // 1. Get all glyph names (IDs)

        [HttpGet] // GET: api/glyphs 
        public IActionResult GetGlyphs()
        {
            var files = Directory.GetFiles(_glyphPath, "*.svg")
                .Select(f => Path.GetFileNameWithoutExtension(f));

            return Ok(files.Select(id => new { id }));
        }

        [HttpGet("{id}.svg")]
        [ProducesResponseType(typeof(PhysicalFileResult), 200)]
        [ProducesResponseType(typeof(NotFoundResult), 404)]
        public IActionResult GetGlyphAsSvg(string id)
        {
            var path = Path.Combine(_glyphPath, $"{id}.svg");

            if (!System.IO.File.Exists(path))
                return NotFound();

            return PhysicalFile(path, "image/svg+xml");
        }


    }
}
